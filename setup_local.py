#!/usr/bin/env python3
"""
Simple setup script for running SecureAuth locally with in-memory storage
"""
import subprocess
import sys
import os

def main():
    print("🚀 SecureAuth Local Setup (In-Memory Storage)")
    print("=" * 50)
    
    # Check Python version
    if sys.version_info < (3, 8):
        print("❌ Python 3.8+ required")
        sys.exit(1)
    
    print("✅ Python version OK")
    
    # Install Python dependencies
    print("📦 Installing Python dependencies...")
    subprocess.run([
        sys.executable, '-m', 'pip', 'install',
        'django', 'djangorestframework', 'django-cors-headers',
        'pyjwt', 'pyotp', 'qrcode', 'pillow', 'requests'
    ], check=True)
    
    # Set up Django database
    print("💾 Setting up in-memory database...")
    os.chdir('backend')
    subprocess.run([sys.executable, 'manage.py', 'migrate'], check=True)
    os.chdir('..')
    
    # Install Node.js dependencies
    print("📦 Installing Node.js dependencies...")
    subprocess.run(['npm', 'install'], check=True)
    
    print("\n✅ Setup complete!")
    print("\n🚀 To start the application:")
    print("1. Start Django: cd backend && python manage.py runserver 0.0.0.0:8000")
    print("2. Start React: npm run dev")
    print("\nOr use: python run_inmemory_demo.py")
    
    print("\n🌐 Access points:")
    print("• Frontend: http://localhost:5000")
    print("• Backend API: http://localhost:8000")
    print("• No database setup required!")

if __name__ == "__main__":
    main()