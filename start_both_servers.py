#!/usr/bin/env python3
"""
Start both Django backend and React frontend servers for the SecureAuth system
"""
import subprocess
import sys
import os
import time
import signal
from threading import Thread

def start_django():
    """Start Django development server"""
    print("🔥 Starting Django backend server on port 8000...")
    os.chdir('backend')
    try:
        subprocess.run([sys.executable, 'manage.py', 'runserver', '0.0.0.0:8000'], check=True)
    except KeyboardInterrupt:
        print("\n🛑 Django server stopped")
    except Exception as e:
        print(f"❌ Django server error: {e}")
    finally:
        os.chdir('..')

def start_react():
    """Start React development server"""
    print("⚛️ Starting React frontend server on port 5000...")
    try:
        subprocess.run(['npm', 'run', 'dev'], check=True)
    except KeyboardInterrupt:
        print("\n🛑 React server stopped")
    except Exception as e:
        print(f"❌ React server error: {e}")

def signal_handler(signum, frame):
    """Handle Ctrl+C gracefully"""
    print("\n🛑 Shutting down both servers...")
    sys.exit(0)

if __name__ == "__main__":
    print("🚀 SecureAuth Django + React Development Servers")
    print("=" * 55)
    
    # Set up signal handling for graceful shutdown
    signal.signal(signal.SIGINT, signal_handler)
    
    # Start Django in background thread
    django_thread = Thread(target=start_django, daemon=True)
    django_thread.start()
    
    # Wait a bit for Django to start
    time.sleep(3)
    
    print("\n✅ System Ready:")
    print("🔗 Django API: http://localhost:8000")
    print("🌐 React Frontend: http://localhost:5000")
    print("🔧 Django Admin: http://localhost:8000/admin/")
    
    print("\n📋 Available Features:")
    print("• User registration and login")
    print("• JWT-based authentication") 
    print("• TOTP 2FA with QR codes")
    print("• PostgreSQL database")
    print("• Modern React UI with shadcn/ui")
    
    print("\n⏸️  Press Ctrl+C to stop both servers")
    
    # Start React in main thread
    start_react()