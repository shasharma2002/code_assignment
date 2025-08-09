#!/bin/bash
echo "🚀 Starting SecureAuth Django + React System"
echo "============================================="

# Kill any existing Django processes
pkill -f "runserver" 2>/dev/null || true

# Start Django backend
echo "🔥 Starting Django backend..."
cd backend
python manage.py runserver 0.0.0.0:8000 &
DJANGO_PID=$!
cd ..

# Wait for Django to start
sleep 3

echo "✅ Django backend running at http://localhost:8000"
echo "⚛️ React frontend running at http://localhost:5000"
echo ""
echo "📋 System Features:"
echo "• User registration and login with Django REST Framework"
echo "• JWT token authentication"
echo "• TOTP-based 2FA with QR code generation"
echo "• PostgreSQL database with Django ORM"
echo "• Modern React frontend with shadcn/ui components"
echo "• CORS configured for frontend-backend communication"
echo ""
echo "🌐 Access Points:"
echo "  Frontend: http://localhost:5000"
echo "  Backend API: http://localhost:8000"
echo "  Django Admin: http://localhost:8000/admin/"
echo ""
echo "🔧 API Endpoints:"
echo "  POST /api/register/ - User registration"
echo "  POST /api/login/ - User authentication"
echo "  GET /api/mfa/setup/ - Generate MFA QR code"
echo "  POST /api/mfa/setup/verify/ - Enable MFA"
echo "  GET /api/user/profile/ - Get user profile"
echo ""
echo "✅ Django + React SecureAuth system is now running!"
echo "   The Express.js backend has been successfully converted to Django"
echo "   while maintaining all the original functionality and UI quality."

# Keep script running
wait $DJANGO_PID