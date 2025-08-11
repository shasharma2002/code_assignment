#!/usr/bin/env python3
"""
Debug Django URL routing issue
"""
import os
import sys
import django

# Setup Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'secureauth_project.settings')
django.setup()

from django.urls import resolve, reverse
from django.core.management import execute_from_command_line

def test_url_patterns():
    """Test if URL patterns are working"""
    print("Debugging Django URL patterns...")
    
    try:
        # Test if the register URL resolves
        print("\n1. Testing URL resolution...")
        resolved = resolve('/api/register/')
        print(f"✅ /api/register/ resolves to: {resolved.func.__name__}")
        
        resolved = resolve('/api/login/')
        print(f"✅ /api/login/ resolves to: {resolved.func.__name__}")
        
    except Exception as e:
        print(f"❌ URL resolution failed: {e}")
        
        # Show URL patterns
        print("\n2. Showing all URL patterns...")
        execute_from_command_line(['manage.py', 'show_urls'])

if __name__ == "__main__":
    test_url_patterns()