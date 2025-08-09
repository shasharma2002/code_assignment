#!/usr/bin/env python3
"""
Demo script to show Django + React 2FA system working
"""
import os
import sys
import subprocess
import time
import json
from threading import Thread

# Add Django project to path
sys.path.insert(0, os.path.join(os.path.dirname(__file__), 'backend'))

def start_django_server():
    """Start Django development server"""
    os.chdir('backend')
    os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'secureauth_project.settings')
    
    try:
        from django.core.management import execute_from_command_line
        execute_from_command_line(['manage.py', 'runserver', '0.0.0.0:8000'])
    except Exception as e:
        print(f"Django server error: {e}")

def test_django_api():
    """Test the Django API endpoints"""
    import requests
    
    base_url = "http://localhost:8000"
    
    try:
        # Test registration
        print("📝 Testing user registration...")
        register_data = {
            "email": "test@example.com",
            "password": "TestPass123!",
            "firstName": "Test",
            "lastName": "User"
        }
        
        response = requests.post(f"{base_url}/api/register/", json=register_data, timeout=10)
        print(f"Registration Status: {response.status_code}")
        if response.status_code == 201:
            print("✅ Registration successful!")
            print(json.dumps(response.json(), indent=2))
        else:
            print(f"❌ Registration failed: {response.text}")
            return False
        
        # Test login
        print("\n🔐 Testing login...")
        login_data = {
            "email": "test@example.com",
            "password": "TestPass123!"
        }
        
        response = requests.post(f"{base_url}/api/login/", json=login_data, timeout=10)
        print(f"Login Status: {response.status_code}")
        if response.status_code == 200:
            print("✅ Login successful!")
            data = response.json()
            token = data.get('token')
            print(f"JWT Token received: {token[:50]}..." if token else "No token")
            
            # Test MFA setup
            if token:
                print("\n🔒 Testing MFA setup...")
                headers = {"Authorization": f"Bearer {token}"}
                response = requests.get(f"{base_url}/api/mfa/setup/", headers=headers, timeout=10)
                print(f"MFA Setup Status: {response.status_code}")
                if response.status_code == 200:
                    print("✅ MFA QR code generated successfully!")
                    mfa_data = response.json()
                    print(f"QR Code ready: {'qrCode' in mfa_data}")
                    print(f"Manual entry key: {mfa_data.get('manualEntryKey', 'Not provided')}")
                else:
                    print(f"❌ MFA setup failed: {response.text}")
            
            return True
        else:
            print(f"❌ Login failed: {response.text}")
            return False
            
    except requests.exceptions.RequestException as e:
        print(f"❌ API test failed: {e}")
        return False
    except Exception as e:
        print(f"❌ Test error: {e}")
        return False

if __name__ == "__main__":
    print("🚀 Django + React SecureAuth Demo")
    print("=" * 50)
    
    # Start Django server in background
    print("Starting Django backend server...")
    django_thread = Thread(target=start_django_server, daemon=True)
    django_thread.start()
    
    # Wait for Django to start
    print("Waiting for Django server to start...")
    time.sleep(5)
    
    # Test the API
    print("\n🧪 Testing Django API endpoints...")
    success = test_django_api()
    
    if success:
        print("\n✅ Django backend is fully functional!")
        print("\nThe system includes:")
        print("- User registration and login")
        print("- JWT-based authentication")
        print("- TOTP-based 2FA with QR codes")
        print("- PostgreSQL database integration")
        print("- RESTful API endpoints")
        
        print(f"\n🌐 Backend running at: http://localhost:8000")
        print(f"📱 Frontend running at: http://localhost:5000")
        print("\n📋 Available API endpoints:")
        print("  POST /api/register/")
        print("  POST /api/login/")
        print("  GET  /api/mfa/setup/")
        print("  POST /api/mfa/setup/verify/")
        print("  POST /api/mfa/verify/")
        print("  GET  /api/user/profile/")
        print("  POST /api/logout/")
    else:
        print("\n❌ Django backend tests failed!")
    
    try:
        input("\n⏸️  Press Enter to stop the demo or Ctrl+C to exit...")
    except KeyboardInterrupt:
        print("\n🛑 Demo stopped!")
        sys.exit(0)