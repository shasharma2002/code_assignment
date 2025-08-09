#!/usr/bin/env python3
"""
Start Django development server
"""
import os
import sys

if __name__ == "__main__":
    os.environ.setdefault("DJANGO_SETTINGS_MODULE", "secureauth_project.settings")
    try:
        from django.core.management import execute_from_command_line
        execute_from_command_line(["manage.py", "runserver", "0.0.0.0:8000"])
    except ImportError as exc:
        raise ImportError(
            "Couldn't import Django. Are you sure it's installed and "
            "available on your PYTHONPATH environment variable? Did you "
            "forget to activate a virtual environment?"
        ) from exc