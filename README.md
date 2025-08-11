# Navigate to backend directory
cd backend
# Create Python virtual environment
python -m venv venv
# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On Mac/Linux:
source venv/bin/activate
# Install Python dependencies
pip install django djangorestframework django-cors-headers psycopg2-binary pyjwt pyotp qrcode pillow python-decouple dj-database-url requests
# Set up environment variables
# Create a .env file in the backend directory with:
DEBUG=True
SECRET_KEY=your-secret-key-here
JWT_SECRET=your-jwt-secret-here

Then run the following commands:
python manage.py makemigrations
python manage.py migrate
python manage.py runserver

cd ..

npm install

npm run dev

Now, we have the application frontend running at localhost:5000
backend at localhost:8000
admin panel at localhost:8000/admin

Test the System

1. **Register a new user** via the React frontend
2. **Login** and test the authentication
3. **Set up 2FA** with QR codes
4. **Access Django admin** 
