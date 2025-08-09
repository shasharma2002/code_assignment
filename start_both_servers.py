#!/usr/bin/env python3
"""
Start both Django backend and frontend development servers
Django will run on port 8000, frontend on port 5000
"""
import subprocess
import sys
import os
import signal
import time
from threading import Thread

def start_django():
    """Start Django server"""
    print("🚀 Starting Django backend server on port 8000...")
    os.chdir('backend')
    subprocess.run([sys.executable, 'run_django.py'])

def start_frontend():
    """Start frontend server"""
    print("🚀 Starting React frontend server on port 5000...")
    subprocess.run(['npm', 'run', 'dev'])

def signal_handler(signum, frame):
    print('\n🛑 Shutting down servers...')
    sys.exit(0)

if __name__ == "__main__":
    signal.signal(signal.SIGINT, signal_handler)
    
    # Start Django server in background thread
    django_thread = Thread(target=start_django, daemon=True)
    django_thread.start()
    
    # Wait a bit for Django to start
    time.sleep(2)
    
    try:
        # Start frontend server in main thread
        start_frontend()
    except KeyboardInterrupt:
        print('\n🛑 Received interrupt, shutting down...')
        sys.exit(0)