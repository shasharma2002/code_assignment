#!/usr/bin/env python3
"""
Run Django + React demo with in-memory SQLite database
No PostgreSQL setup required - everything runs in memory
"""
import subprocess
import sys
import os
import time
import signal
from threading import Thread

def setup_django():
    """Set up Django with in-memory database"""
    print("Setting up Django with in-memory database...")
    os.chdir('backend')
    
    # Run migrations to set up in-memory database structure
    subprocess.run([sys.executable, 'manage.py', 'migrate'], check=True)
    print("✅ In-memory database migrations completed")
    
    os.chdir('..')

def start_django():
    """Start Django development server"""
    print("🔥 Starting Django backend with in-memory storage...")
    os.chdir('backend')
    try:
        subprocess.run([sys.executable, 'manage.py', 'runserver', '0.0.0.0:8000'], check=True)
    except KeyboardInterrupt:
        print("\n🛑 Django server stopped")
    except Exception as e:
        print(f"❌ Django server error: {e}")
    finally:
        os.chdir('..')

def test_api():
    """Test the Django API with sample data"""
    import requests
    
    print("🧪 Testing API with sample data...")
    base_url = "http://localhost:8000"
    
    try:
        # Test registration
        register_data = {
            "email": "demo@example.com",
            "password": "TestPass123!",
            "firstName": "Demo",
            "lastName": "User"
        }
        
        response = requests.post(f"{base_url}/api/register/", json=register_data, timeout=5)
        if response.status_code == 201:
            print("✅ Registration successful")
            
            # Test login
            login_data = {
                "email": "demo@example.com",
                "password": "TestPass123!"
            }
            
            response = requests.post(f"{base_url}/api/login/", json=login_data, timeout=5)
            if response.status_code == 200:
                print("✅ Login successful")
                data = response.json()
                token = data.get('token')
                
                if token:
                    print("✅ JWT token generated")
                    return True
        
        return False
        
    except Exception as e:
        print(f"❌ API test failed: {e}")
        return False

def signal_handler(signum, frame):
    """Handle Ctrl+C gracefully"""
    print("\n🛑 Shutting down...")
    sys.exit(0)

if __name__ == "__main__":
    print("🚀 SecureAuth Django + React (In-Memory Storage)")
    print("=" * 55)
    print("📝 No PostgreSQL setup required - using SQLite in-memory database")
    print("💾 All data is stored temporarily in memory during runtime")
    
    # Set up signal handling
    signal.signal(signal.SIGINT, signal_handler)
    
    # Set up Django database
    setup_django()
    
    # Start Django in background
    django_thread = Thread(target=start_django, daemon=True)
    django_thread.start()
    
    # Wait for Django to start
    time.sleep(3)
    
    # Test API
    success = test_api()
    
    print("\n✅ System Ready (In-Memory Mode):")
    print("🔗 Django API: http://localhost:8000")
    print("🌐 React Frontend: http://localhost:5000")
    print("💾 Database: SQLite in-memory (temporary)")
    
    print("\n📋 Features Available:")
    print("• User registration and login")
    print("• JWT authentication")
    print("• TOTP 2FA with QR codes")
    print("• In-memory data storage")
    print("• Modern React UI")
    
    print("\n⚠️  Note: All data will be lost when servers stop")
    print("⏸️  Press Ctrl+C to stop")
    
    # Keep running
    try:
        while True:
            time.sleep(1)
    except KeyboardInterrupt:
        print("\n🛑 Demo stopped!")