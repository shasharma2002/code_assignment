#!/bin/bash
echo "🚀 Starting SecureAuth Django + React (Local Setup)"
echo "=================================================="

# Activate virtual environment if it exists
if [ -d ".venv" ]; then
    echo "Activating virtual environment..."
    source .venv/bin/activate
elif [ -d "venv" ]; then
    echo "Activating virtual environment..."
    source venv/bin/activate
fi

# Kill any existing processes
pkill -f "runserver" 2>/dev/null || true
pkill -f "npm run dev" 2>/dev/null || true

# Start Django backend
echo "🔥 Starting Django backend..."
cd backend
python manage.py runserver 0.0.0.0:8000 &
DJANGO_PID=$!
cd ..

# Wait for Django to start
sleep 3

echo "✅ Django backend running at http://localhost:8000"
echo "⚛️ To start React frontend, run in another terminal: npm run dev"
echo ""
echo "📋 System Features:"
echo "• User registration and login"
echo "• JWT token authentication"
echo "• TOTP-based 2FA with QR codes"
echo "• SQLite database (local file)"
echo "• Modern React UI with shadcn/ui"
echo ""
echo "🌐 Access Points:"
echo "  Backend API: http://localhost:8000"
echo "  Django Admin: http://localhost:8000/admin/"
echo "  Frontend (when started): http://localhost:5000"
echo ""
echo "🔑 Admin Login: admin@example.com / admin123"
echo ""
echo "Press Ctrl+C to stop Django server"

# Keep Django running
wait $DJANGO_PID