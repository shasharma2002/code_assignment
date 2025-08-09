import { apiRequest } from "./queryClient";

export interface AuthUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  mfaEnabled: boolean;
}

export interface LoginResponse {
  token: string;
  user: AuthUser;
  requiresMfa: boolean;
}

export const authApi = {
  login: async (email: string, password: string): Promise<LoginResponse> => {
    const response = await apiRequest("POST", "/api/login", { email, password });
    return response.json();
  },

  register: async (userData: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
  }) => {
    const response = await apiRequest("POST", "/api/register", userData);
    return response.json();
  },

  logout: async () => {
    const response = await apiRequest("POST", "/api/logout");
    return response.json();
  },

  getMfaSetup: async (): Promise<{
    secret: string;
    qrCode: string;
    manualEntryKey: string;
  }> => {
    const response = await apiRequest("GET", "/api/mfa/setup");
    return response.json();
  },

  verifyMfaSetup: async (token: string) => {
    const response = await apiRequest("POST", "/api/mfa/setup/verify", { token });
    return response.json();
  },

  verifyMfa: async (token: string) => {
    const response = await apiRequest("POST", "/api/mfa/verify", { token });
    return response.json();
  },

  getProfile: async (): Promise<AuthUser & { createdAt: string; lastLogin: string | null }> => {
    const response = await apiRequest("GET", "/api/user/profile");
    return response.json();
  },
};

export const setAuthToken = (token: string) => {
  localStorage.setItem("auth_token", token);
};

export const getAuthToken = () => {
  return localStorage.getItem("auth_token");
};

export const removeAuthToken = () => {
  localStorage.removeItem("auth_token");
};

export const isAuthenticated = () => {
  return !!getAuthToken();
};
