import jwt
from django.conf import settings
from django.contrib.auth import get_user_model
from datetime import datetime, timedelta
import pyotp
import qrcode
from io import BytesIO
import base64

User = get_user_model()

def generate_jwt_token(user):
    """Generate JWT token for user"""
    payload = {
        'userId': str(user.id),
        'email': user.email,
        'exp': datetime.utcnow() + timedelta(hours=24),
        'iat': datetime.utcnow()
    }
    return jwt.encode(payload, settings.JWT_SECRET, algorithm='HS256')

def verify_jwt_token(token):
    """Verify JWT token and return user"""
    try:
        payload = jwt.decode(token, settings.JWT_SECRET, algorithms=['HS256'])
        user_id = payload.get('userId')
        if user_id:
            user = User.objects.get(id=user_id)
            return user
    except (jwt.ExpiredSignatureError, jwt.InvalidTokenError, User.DoesNotExist):
        pass
    return None

def generate_mfa_secret():
    """Generate a new MFA secret"""
    return pyotp.random_base32()

def generate_qr_code(user, secret):
    """Generate QR code for MFA setup"""
    totp_uri = pyotp.totp.TOTP(secret).provisioning_uri(
        name=user.email,
        issuer_name="SecureAuth"
    )
    
    import qrcode as qr_module
    qr = qr_module.QRCode(version=1, box_size=10, border=5)
    qr.add_data(totp_uri)
    qr.make(fit=True)
    
    img = qr.make_image(fill_color="black", back_color="white")
    
    buffer = BytesIO()
    img.save(buffer, format='PNG')
    buffer.seek(0)
    img_str = base64.b64encode(buffer.read()).decode()
    
    return f"data:image/png;base64,{img_str}"

def verify_totp_token(secret, token):
    """Verify TOTP token"""
    totp = pyotp.TOTP(secret)
    return totp.verify(token, valid_window=1)