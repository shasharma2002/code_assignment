# SecureAuth - Django + React 2FA Authentication System

## Overview

SecureAuth is a full-stack web application that provides secure user authentication with multi-factor authentication (MFA) capabilities. The system is built with React on the frontend, Django REST Framework on the backend, and uses PostgreSQL for data persistence. The application implements TOTP-based MFA using authenticator apps, JWT-based authentication, and features a modern UI built with shadcn/ui components and Tailwind CSS.

**Major Update (Aug 2025)**: Successfully converted from Express.js backend to Django REST Framework to meet Django assessment requirements while maintaining all existing functionality and UI quality. All API endpoints are functional and the React frontend properly connects to Django with fixed error handling.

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
- **Framework**: Django REST Framework for the REST API server
- **Authentication**: JWT-based authentication with Django's built-in password hashing
- **MFA Implementation**: TOTP (Time-based One-Time Password) using the `pyotp` library with QR code generation via `qrcode`
- **Database Layer**: Django ORM with PostgreSQL for robust database operations
- **Session Management**: Django's session framework with JWT token-based authentication
- **API Structure**: RESTful endpoints organized by Django apps with Django middleware for authentication
- **Custom User Model**: Extended Django User model with MFA fields (mfa_enabled, mfa_secret)

The Django backend implements a clean architecture with separation between models, serializers, views, and utilities. Custom middleware handles JWT authentication across API endpoints.

### Data Storage
- **Primary Database**: SQLite in-memory database (for easy local development) or PostgreSQL for production
- **Local Development**: SQLite in-memory storage requiring no database setup
- **Production**: PostgreSQL with Django ORM for schema management and migrations
- **Schema Design**: Custom User model extending Django's AbstractUser with additional MFA fields
- **Migration Management**: Django migrations for database schema changes and updates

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
- **Django**: Built-in password hashing and verification
- **PyJWT**: JWT token generation and verification
- **pyotp**: TOTP generation and verification for MFA
- **qrcode**: QR code generation for MFA setup
- **django-cors-headers**: Cross-origin resource sharing support

### Frontend Libraries
- **TanStack Query**: Server state management and caching
- **React Hook Form**: Form handling and validation
- **Zod**: Runtime type validation and schema definition
- **Wouter**: Lightweight client-side routing
- **shadcn/ui**: Pre-built UI components based on Radix UI
- **Tailwind CSS**: Utility-first CSS framework

### Development & Build Tools
- **Vite**: Frontend build tool and development server
- **Django**: Built-in development server and admin interface
- **TypeScript**: Type safety for the frontend
- **Python**: Backend development with Django ecosystem

### Third-Party Integrations
- **Replit Integration**: Development environment support with runtime error overlay and cartographer plugins for enhanced debugging experience