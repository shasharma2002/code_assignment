#!/usr/bin/env python3
"""
Quick fix for Django signup 401 issue by testing directly
"""
import os
import sys
import django

# Setup Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'secureauth_project.settings')
django.setup()

from django.test import Client
from django.urls import reverse
import json

def test_api_directly():
    """Test API endpoints directly without middleware interference"""
    print("Testing Django API endpoints directly...")
    
    client = Client()
    
    # Test signup
    signup_data = {
        "email": "direct@example.com",
        "password": "TestPass123!",
        "firstName": "Direct",
        "lastName": "Test"
    }
    
    print("\n1. Testing signup...")
    response = client.post(
        '/api/register/',
        data=json.dumps(signup_data),
        content_type='application/json'
    )
    
    print(f"Signup Status: {response.status_code}")
    print(f"Signup Response: {response.content.decode()}")
    
    if response.status_code == 201:
        print("✅ SUCCESS: Signup working!")
        
        # Test login
        login_data = {
            "email": "direct@example.com", 
            "password": "TestPass123!"
        }
        
        print("\n2. Testing login...")
        response = client.post(
            '/api/login/',
            data=json.dumps(login_data),
            content_type='application/json'
        )
        
        print(f"Login Status: {response.status_code}")
        print(f"Login Response: {response.content.decode()}")
        
        if response.status_code == 200:
            print("✅ SUCCESS: Login working!")
            return True
    
    print("❌ FAILED: API endpoints not working properly")
    return False

if __name__ == "__main__":
    success = test_api_directly()
    
    if success:
        print("\n🎉 Django API is working correctly!")
        print("The issue is likely with CORS or middleware configuration.")
        print("To fix the React frontend connection:")
        print("1. Make sure Django is running on port 8000")
        print("2. Make sure React is running on port 5000") 
        print("3. CORS should allow localhost:5000")
    else:
        print("\n❌ Django API has issues that need fixing")