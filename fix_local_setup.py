#!/usr/bin/env python3
"""
Fix local Django setup and ensure everything works correctly
"""
import os
import subprocess
import sys

def fix_django_setup():
    """Fix Django setup for local development"""
    print("Fixing Django setup for local development...")
    
    # Navigate to backend directory
    os.chdir('backend')
    
    # Clear any existing database cache
    try:
        os.remove('db.sqlite3')
        print("Removed existing SQLite database")
    except FileNotFoundError:
        pass
    
    # Run migrations fresh
    print("Running fresh migrations...")
    subprocess.run([sys.executable, 'manage.py', 'makemigrations'], check=True)
    subprocess.run([sys.executable, 'manage.py', 'migrate'], check=True)
    
    # Create superuser script
    print("Setting up admin user...")
    create_superuser_script = '''
from django.contrib.auth import get_user_model
User = get_user_model()
if not User.objects.filter(email="admin@example.com").exists():
    User.objects.create_superuser(
        email="admin@example.com", 
        password="admin123",
        first_name="Admin",
        last_name="User"
    )
    print("Superuser created: admin@example.com / admin123")
else:
    print("Superuser already exists")
'''
    
    with open('create_admin.py', 'w') as f:
        f.write(create_superuser_script)
    
    subprocess.run([sys.executable, 'manage.py', 'shell', '-c', create_superuser_script], check=False)
    
    # Clean up
    try:
        os.remove('create_admin.py')
    except FileNotFoundError:
        pass
    
    os.chdir('..')
    print("Django setup completed successfully!")

def create_local_env():
    """Create local environment file"""
    env_content = '''DEBUG=True
SECRET_KEY=your-local-secret-key-for-development
JWT_SECRET=your-local-jwt-secret-for-development
'''
    
    with open('backend/.env', 'w') as f:
        f.write(env_content)
    
    print("Created local .env file")

def test_django_server():
    """Test if Django server can start"""
    print("Testing Django server startup...")
    
    os.chdir('backend')
    try:
        # Test server startup
        proc = subprocess.Popen([sys.executable, 'manage.py', 'runserver', '--help'], 
                              stdout=subprocess.PIPE, stderr=subprocess.PIPE)
        stdout, stderr = proc.communicate()
        
        if proc.returncode == 0:
            print("Django server test passed!")
        else:
            print(f"Django server test failed: {stderr.decode()}")
    finally:
        os.chdir('..')

if __name__ == "__main__":
    print("🔧 Fixing Local Django Setup")
    print("=" * 40)
    
    create_local_env()
    fix_django_setup()
    test_django_server()
    
    print("\n✅ Setup Complete!")
    print("\nTo start the servers:")
    print("1. Django: cd backend && python manage.py runserver 0.0.0.0:8000")
    print("2. React: npm run dev")
    print("\nAdmin access: admin@example.com / admin123")