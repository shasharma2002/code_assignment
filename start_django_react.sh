#!/bin/bash
echo "🚀 Starting Django + React SecureAuth Application..."

# Function to handle cleanup
cleanup() {
    echo "🛑 Shutting down servers..."
    jobs -p | xargs -r kill
    exit 0
}

# Set up signal handlers
trap cleanup SIGINT SIGTERM

# Start Django server in background
echo "🔥 Starting Django backend on port 8000..."
cd backend
python manage.py runserver 0.0.0.0:8000 &
DJANGO_PID=$!

# Wait a moment for Django to start
sleep 3

# Go back to root directory for React
cd ..

# Start React development server
echo "⚛️  Starting React frontend on port 5000..."
npm run dev &
REACT_PID=$!

# Wait for both processes
wait $DJANGO_PID $REACT_PID