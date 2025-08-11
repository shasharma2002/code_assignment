#!/usr/bin/env python3
"""
Test signup endpoint directly to debug the 401 issue
"""
import os
import sys
import django

# Setup Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'secureauth_project.settings')
django.setup()

from django.test import Client
from django.contrib.auth import get_user_model
import json

def test_signup():
    client = Client()
    
    # Test data
    signup_data = {
        "email": "debug@example.com",
        "password": "TestPass123!",
        "firstName": "Debug",
        "lastName": "User"
    }
    
    print("Testing signup endpoint...")
    response = client.post(
        '/api/register/',
        data=json.dumps(signup_data),
        content_type='application/json'
    )
    
    print(f"Status: {response.status_code}")
    print(f"Response: {response.content.decode()}")
    
    if response.status_code == 201:
        print("SUCCESS: Signup working correctly!")
        return True
    else:
        print("FAILED: Signup not working")
        return False

if __name__ == "__main__":
    test_signup()