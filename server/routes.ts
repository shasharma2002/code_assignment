import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { authenticator } from "otplib";
import QRCode from "qrcode";
import { insertUserSchema, loginSchema, mfaVerifySchema, mfaSetupSchema } from "@shared/schema";

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key";

interface AuthRequest extends Express.Request {
  user?: { id: string; email: string };
}

const authenticateToken = async (req: AuthRequest, res: any, next: any) => {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Access token required' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as { userId: string; email: string };
    const user = await storage.getUser(decoded.userId);
    if (!user) {
      return res.status(401).json({ message: 'User not found' });
    }
    req.user = { id: user.id, email: user.email };
    next();
  } catch (error) {
    return res.status(403).json({ message: 'Invalid token' });
  }
};

export async function registerRoutes(app: Express): Promise<Server> {
  // Registration endpoint
  app.post("/api/register", async (req, res) => {
    try {
      const userData = insertUserSchema.parse(req.body);
      
      // Check if user already exists
      const existingUser = await storage.getUserByEmail(userData.email);
      if (existingUser) {
        return res.status(400).json({ message: "User already exists" });
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(userData.password, 10);
      
      // Create user
      const user = await storage.createUser({
        ...userData,
        password: hashedPassword,
      });

      res.status(201).json({ 
        message: "User created successfully",
        user: {
          id: user.id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
        }
      });
    } catch (error) {
      console.error("Registration error:", error);
      res.status(400).json({ message: "Invalid registration data" });
    }
  });

  // Login endpoint
  app.post("/api/login", async (req, res) => {
    try {
      const { email, password } = loginSchema.parse(req.body);
      
      // Find user
      const user = await storage.getUserByEmail(email);
      if (!user) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      // Verify password
      const validPassword = await bcrypt.compare(password, user.password);
      if (!validPassword) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      // Update last login
      await storage.updateLastLogin(user.id);

      // Generate token
      const token = jwt.sign(
        { userId: user.id, email: user.email },
        JWT_SECRET,
        { expiresIn: "24h" }
      );

      res.json({
        token,
        user: {
          id: user.id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          mfaEnabled: user.mfaEnabled,
        },
        requiresMfa: user.mfaEnabled,
      });
    } catch (error) {
      console.error("Login error:", error);
      res.status(400).json({ message: "Invalid login data" });
    }
  });

  // MFA Setup - Generate QR Code
  app.get("/api/mfa/setup", authenticateToken, async (req: AuthRequest, res) => {
    try {
      const user = await storage.getUser(req.user!.id);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      if (user.mfaEnabled) {
        return res.status(400).json({ message: "MFA already enabled" });
      }

      // Generate secret
      const secret = authenticator.generateSecret();
      
      // Create TOTP URL
      const otpauthUrl = authenticator.keyuri(
        user.email,
        "SecureAuth",
        secret
      );

      // Generate QR code
      const qrCodeDataUrl = await QRCode.toDataURL(otpauthUrl);

      // Store secret temporarily (not enabled yet)
      await storage.updateUser(user.id, { mfaSecret: secret });

      res.json({
        secret,
        qrCode: qrCodeDataUrl,
        manualEntryKey: secret,
      });
    } catch (error) {
      console.error("MFA setup error:", error);
      res.status(500).json({ message: "Failed to generate MFA setup" });
    }
  });

  // MFA Setup - Verify and Enable
  app.post("/api/mfa/setup/verify", authenticateToken, async (req: AuthRequest, res) => {
    try {
      const { token } = mfaSetupSchema.parse(req.body);
      
      const user = await storage.getUser(req.user!.id);
      if (!user || !user.mfaSecret) {
        return res.status(400).json({ message: "MFA setup not initiated" });
      }

      // Verify token
      const isValid = authenticator.verify({
        token,
        secret: user.mfaSecret,
      });

      if (!isValid) {
        return res.status(400).json({ message: "Invalid verification code" });
      }

      // Enable MFA
      await storage.updateUser(user.id, { mfaEnabled: true });

      res.json({ message: "MFA successfully enabled" });
    } catch (error) {
      console.error("MFA verification error:", error);
      res.status(400).json({ message: "Invalid verification code" });
    }
  });

  // MFA Verification during login
  app.post("/api/mfa/verify", authenticateToken, async (req: AuthRequest, res) => {
    try {
      const { token } = mfaVerifySchema.parse(req.body);
      
      const user = await storage.getUser(req.user!.id);
      if (!user || !user.mfaEnabled || !user.mfaSecret) {
        return res.status(400).json({ message: "MFA not enabled for this user" });
      }

      // Verify token
      const isValid = authenticator.verify({
        token,
        secret: user.mfaSecret,
      });

      if (!isValid) {
        return res.status(400).json({ message: "Invalid verification code" });
      }

      res.json({ message: "MFA verification successful" });
    } catch (error) {
      console.error("MFA verification error:", error);
      res.status(400).json({ message: "Invalid verification code" });
    }
  });

  // Get current user profile
  app.get("/api/user/profile", authenticateToken, async (req: AuthRequest, res) => {
    try {
      const user = await storage.getUser(req.user!.id);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      res.json({
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        mfaEnabled: user.mfaEnabled,
        createdAt: user.createdAt,
        lastLogin: user.lastLogin,
      });
    } catch (error) {
      console.error("Profile error:", error);
      res.status(500).json({ message: "Failed to fetch profile" });
    }
  });

  // Logout endpoint
  app.post("/api/logout", authenticateToken, async (req: AuthRequest, res) => {
    res.json({ message: "Logged out successfully" });
  });

  const httpServer = createServer(app);
  return httpServer;
}
