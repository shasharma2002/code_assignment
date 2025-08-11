from rest_framework import status
from rest_framework.response import Response
from rest_framework.decorators import api_view
from django.views.decorators.csrf import csrf_exempt
from django.contrib.auth import authenticate
from django.contrib.auth.hashers import check_password
from django.utils import timezone
from .models import User
from .serializers import (
    UserRegistrationSerializer, 
    LoginSerializer,
    MFAVerifySerializer,
    MFASetupSerializer,
    UserProfileSerializer
)
from .utils import generate_jwt_token, generate_mfa_secret, generate_qr_code, verify_totp_token, verify_jwt_token

@api_view(['POST'])
def register(request):
    """Register a new user"""
    try:
        serializer = UserRegistrationSerializer(data=request.data)
        if serializer.is_valid():
            user = serializer.save()
            return Response({
                'message': 'User created successfully',
                'user': {
                    'id': str(user.id),
                    'email': user.email,
                    'firstName': user.first_name,
                    'lastName': user.last_name,
                }
            }, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    except Exception as e:
        return Response({'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

@api_view(['POST'])
def login(request):
    """User login with optional MFA"""
    try:
        serializer = LoginSerializer(data=request.data)
        if serializer.is_valid():
            email = serializer.validated_data['email']
            password = serializer.validated_data['password']
        
        try:
            user = User.objects.get(email=email)
            if check_password(password, user.password):
                # Update last login
                user.last_login_time = timezone.now()
                user.save()
                
                # Generate JWT token
                token = generate_jwt_token(user)
                
                return Response({
                    'token': token,
                    'user': {
                        'id': str(user.id),
                        'email': user.email,
                        'firstName': user.first_name,
                        'lastName': user.last_name,
                        'mfaEnabled': user.mfa_enabled,
                    },
                    'requiresMfa': user.mfa_enabled,
                })
            else:
                return Response({'message': 'Invalid credentials'}, status=status.HTTP_401_UNAUTHORIZED)
                
        except User.DoesNotExist:
            return Response({'message': 'Invalid credentials'}, status=status.HTTP_401_UNAUTHORIZED)
    
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    except Exception as e:
        return Response({'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

@api_view(['GET']) 
def mfa_setup(request):
    """Generate QR code for MFA setup"""
    # Get user from JWT token
    auth_header = request.META.get('HTTP_AUTHORIZATION')
    if not auth_header or not auth_header.startswith('Bearer '):
        return Response({'message': 'Authorization token required'}, status=status.HTTP_401_UNAUTHORIZED)
    
    token = auth_header.split(' ')[1]
    user = verify_jwt_token(token)
    if not user:
        return Response({'message': 'Invalid token'}, status=status.HTTP_401_UNAUTHORIZED)
    
    if user.mfa_enabled:
        return Response({'message': 'MFA already enabled'}, status=status.HTTP_400_BAD_REQUEST)
    
    # Generate secret
    secret = generate_mfa_secret()
    
    # Generate QR code
    qr_code = generate_qr_code(user, secret)
    
    # Store secret temporarily (not enabled yet)
    user.mfa_secret = secret
    user.save()
    
    return Response({
        'secret': secret,
        'qrCode': qr_code,
        'manualEntryKey': secret,
    })

@api_view(['POST'])
def mfa_setup_verify(request):
    """Verify and enable MFA"""
    # Get user from JWT token
    auth_header = request.META.get('HTTP_AUTHORIZATION')
    if not auth_header or not auth_header.startswith('Bearer '):
        return Response({'message': 'Authorization token required'}, status=status.HTTP_401_UNAUTHORIZED)
    
    token = auth_header.split(' ')[1]
    user = verify_jwt_token(token)
    if not user:
        return Response({'message': 'Invalid token'}, status=status.HTTP_401_UNAUTHORIZED)
        
    serializer = MFASetupSerializer(data=request.data)
    if serializer.is_valid():
        token = serializer.validated_data['token']
        
        if not user.mfa_secret:
            return Response({'message': 'MFA setup not initiated'}, status=status.HTTP_400_BAD_REQUEST)
        
        # Verify token
        if verify_totp_token(user.mfa_secret, token):
            # Enable MFA
            user.mfa_enabled = True
            user.save()
            
            return Response({'message': 'MFA successfully enabled'})
        else:
            return Response({'message': 'Invalid verification code'}, status=status.HTTP_400_BAD_REQUEST)
    
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['POST'])
def mfa_verify(request):
    """Verify MFA during login"""
    # Get user from JWT token
    auth_header = request.META.get('HTTP_AUTHORIZATION')
    if not auth_header or not auth_header.startswith('Bearer '):
        return Response({'message': 'Authorization token required'}, status=status.HTTP_401_UNAUTHORIZED)
    
    token = auth_header.split(' ')[1]
    user = verify_jwt_token(token)
    if not user:
        return Response({'message': 'Invalid token'}, status=status.HTTP_401_UNAUTHORIZED)
        
    serializer = MFAVerifySerializer(data=request.data)
    if serializer.is_valid():
        token = serializer.validated_data['token']
        
        if not user.mfa_enabled or not user.mfa_secret:
            return Response({'message': 'MFA not enabled for this user'}, status=status.HTTP_400_BAD_REQUEST)
        
        # Verify token
        if verify_totp_token(user.mfa_secret, token):
            return Response({'message': 'MFA verification successful'})
        else:
            return Response({'message': 'Invalid verification code'}, status=status.HTTP_400_BAD_REQUEST)
    
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET'])
def user_profile(request):
    """Get current user profile"""
    # Get user from JWT token
    auth_header = request.META.get('HTTP_AUTHORIZATION')
    if not auth_header or not auth_header.startswith('Bearer '):
        return Response({'message': 'Authorization token required'}, status=status.HTTP_401_UNAUTHORIZED)
    
    token = auth_header.split(' ')[1]
    user = verify_jwt_token(token)
    if not user:
        return Response({'message': 'Invalid token'}, status=status.HTTP_401_UNAUTHORIZED)
    serializer = UserProfileSerializer(user)
    return Response(serializer.data)

@api_view(['POST'])
def logout(request):
    """Logout user"""
    return Response({'message': 'Logged out successfully'})
