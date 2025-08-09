# SecureAuth - Multi-Factor Authentication System

## Overview

SecureAuth is a full-stack web application that provides secure user authentication with multi-factor authentication (MFA) capabilities. The system is built with React on the frontend, Express.js on the backend, and uses PostgreSQL for data persistence. The application implements TOTP-based MFA using authenticator apps, JWT-based authentication, and features a modern UI built with shadcn/ui components and Tailwind CSS.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript in a single-page application (SPA) architecture
- **Build Tool**: Vite for fast development and optimized production builds
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query for server state management and React Context for authentication state
- **UI Framework**: shadcn/ui component library built on top of Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming support
- **Form Handling**: React Hook Form with Zod for validation

The frontend follows a component-based architecture with pages organized by feature (login, register, MFA setup, dashboard). The authentication flow is managed through a React Context provider that handles user state, token management, and authentication-related API calls.

### Backend Architecture
- **Framework**: Express.js with TypeScript for the REST API server
- **Authentication**: JWT-based authentication with bcrypt for password hashing
- **MFA Implementation**: TOTP (Time-based One-Time Password) using the `otplib` library with QR code generation via `qrcode`
- **Database Layer**: Drizzle ORM with PostgreSQL for type-safe database operations
- **Session Management**: In-memory storage for development with extensible interface for database storage
- **API Structure**: RESTful endpoints organized by feature with middleware for authentication

The backend implements a layered architecture with clear separation between routes, business logic, and data access. The storage interface allows for easy switching between in-memory and database persistence.

### Data Storage
- **Primary Database**: PostgreSQL with Drizzle ORM for schema management and migrations
- **Database Provider**: Neon Database (serverless PostgreSQL) for cloud deployment
- **Schema Design**: Single users table with fields for basic profile information, password hash, MFA settings, and timestamps
- **Migration Management**: Drizzle Kit for database schema migrations and updates

### Authentication & Authorization
- **Primary Authentication**: Email and password with bcrypt hashing (10 rounds)
- **Multi-Factor Authentication**: TOTP-based MFA using RFC 6238 standard, compatible with Google Authenticator, Authy, and other authenticator apps
- **Session Management**: JWT tokens stored in HTTP-only cookies for security
- **Token Strategy**: Stateless JWT tokens with configurable expiration
- **Password Security**: Enforced password complexity requirements (minimum 8 characters, uppercase, lowercase, numbers)

The authentication flow supports both standard login and MFA-protected login, with mandatory MFA setup for new users after initial registration.

## External Dependencies

### Database Services
- **Neon Database**: Serverless PostgreSQL database hosting with connection pooling and automatic scaling

### Authentication & Security Libraries
- **bcrypt**: Password hashing and verification
- **jsonwebtoken**: JWT token generation and verification
- **otplib**: TOTP generation and verification for MFA
- **qrcode**: QR code generation for MFA setup

### Frontend Libraries
- **TanStack Query**: Server state management and caching
- **React Hook Form**: Form handling and validation
- **Zod**: Runtime type validation and schema definition
- **Wouter**: Lightweight client-side routing
- **shadcn/ui**: Pre-built UI components based on Radix UI
- **Tailwind CSS**: Utility-first CSS framework

### Development & Build Tools
- **Vite**: Frontend build tool and development server
- **Drizzle Kit**: Database migration and introspection tool
- **TypeScript**: Type safety across the entire stack
- **ESBuild**: Backend bundling for production deployment

### Third-Party Integrations
- **Replit Integration**: Development environment support with runtime error overlay and cartographer plugins for enhanced debugging experience