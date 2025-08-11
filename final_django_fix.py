#!/usr/bin/env python3
"""
Final fix for Django 401 signup issue by checking everything systematically
"""
import os
import sys

# Add the backend directory to the path
sys.path.insert(0, os.path.join(os.getcwd(), 'backend'))

# Setup Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'secureauth_project.settings')

import django
django.setup()

from django.test import Client
from django.contrib.auth import get_user_model
from rest_framework.test import APIClient
import json

def test_django_signup():
    """Final test of Django signup functionality"""
    print("🔧 Final Django signup fix test...")
    
    # Use API client
    client = APIClient()
    
    # Test data
    signup_data = {
        "email": "finaltest@example.com",
        "password": "TestPass123!",
        "firstName": "Final", 
        "lastName": "Test"
    }
    
    print("\n1. Testing with APIClient...")
    response = client.post(
        '/api/register/',
        signup_data,
        format='json'
    )
    
    print(f"Status: {response.status_code}")
    print(f"Content-Type: {response.get('Content-Type', 'Not Set')}")
    
    if response.status_code == 201:
        print("✅ SUCCESS: Signup working with APIClient!")
        print(f"Response: {response.data}")
        
        # Test login
        login_data = {
            "email": "finaltest@example.com",
            "password": "TestPass123!"
        }
        
        print("\n2. Testing login...")
        response = client.post(
            '/api/login/',
            login_data,
            format='json'
        )
        
        print(f"Login Status: {response.status_code}")
        if response.status_code == 200:
            print("✅ SUCCESS: Login working!")
            print(f"Login Response: {response.data}")
            return True
    else:
        print("❌ FAILED: Signup not working")
        print(f"Response content: {response.content.decode()}")
        
    return False

if __name__ == "__main__":
    print("🚀 Running final Django fix test...")
    success = test_django_signup()
    
    if success:
        print("\n🎉 Django backend is WORKING!")
        print("✅ Signup endpoint: WORKING")
        print("✅ Login endpoint: WORKING")
        print("\nNow you can test the React frontend at http://localhost:5000")
        print("Make sure Django is running on http://localhost:8000")
    else:
        print("\n❌ Django backend still has issues")
        print("Check the error messages above")