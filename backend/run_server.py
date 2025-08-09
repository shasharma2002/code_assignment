#!/usr/bin/env python3
"""
Django development server runner
"""
import os
import sys
import django
from django.core.management import execute_from_command_line

if __name__ == '__main__':
    os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'secureauth_project.settings')
    execute_from_command_line(['manage.py', 'runserver', '0.0.0.0:8000'])