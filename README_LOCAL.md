# SecureAuth - Local Setup Guide

## Quick Start (In-Memory Storage)

No PostgreSQL database setup required! This version uses SQLite in-memory storage.

### Prerequisites
- Python 3.8+
- Node.js 16+
- npm

### One-Command Setup
```bash
python setup_local.py
```

### Manual Setup

1. **Install Python dependencies:**
```bash
pip install django djangorestframework django-cors-headers pyjwt pyotp qrcode pillow requests
```

2. **Set up Django database:**
```bash
cd backend
python manage.py migrate
cd ..
```

3. **Install Node.js dependencies:**
```bash
npm install
```

### Running the Application

**Option A: Auto-start both servers**
```bash
python run_inmemory_demo.py
```

**Option B: Start manually**

Terminal 1 (Django):
```bash
cd backend
python manage.py runserver 0.0.0.0:8000
```

Terminal 2 (React):
```bash
npm run dev
```

### Access Points
- **React Frontend:** http://localhost:5000
- **Django API:** http://localhost:8000
- **Django Admin:** http://localhost:8000/admin/

### Features
- User registration and login
- JWT-based authentication
- TOTP 2FA with QR codes
- In-memory data storage (no database setup needed)
- Modern React UI with shadcn/ui

### API Endpoints
- `POST /api/register/` - User registration
- `POST /api/login/` - User login
- `GET /api/mfa/setup/` - Get MFA QR code
- `POST /api/mfa/setup/verify/` - Enable MFA
- `GET /api/user/profile/` - Get user profile

### Notes
- All data is stored in memory and will be lost when Django server stops
- Perfect for development and testing
- No PostgreSQL installation required
- Converted from Express.js while maintaining all functionality

### Troubleshooting
- Make sure ports 5000 and 8000 are available
- If you get permission errors, try using `python3` instead of `python`
- On Windows, use `py` instead of `python`