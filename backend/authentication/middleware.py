from django.http import JsonResponse
from django.utils.deprecation import MiddlewareMixin
from .utils import verify_jwt_token
import json

class JWTAuthenticationMiddleware(MiddlewareMixin):
    """Middleware to handle JWT authentication for API endpoints"""
    
    def process_request(self, request):
        # Skip authentication for certain endpoints
        skip_auth_paths = [
            '/api/register/',
            '/api/login/',
            '/admin/',
        ]
        
        # Check if path should skip authentication (exact match or starts with)
        for path in skip_auth_paths:
            if request.path == path or request.path == path.rstrip('/'):
                return None
            
        # Check for JWT token in Authorization header
        auth_header = request.META.get('HTTP_AUTHORIZATION')
        if auth_header and auth_header.startswith('Bearer '):
            token = auth_header.split(' ')[1]
            user = verify_jwt_token(token)
            
            if user:
                request.user = user
                return None
            else:
                return JsonResponse({'message': 'Invalid token'}, status=403)
        
        # For API endpoints that require authentication
        if request.path.startswith('/api/'):
            return JsonResponse({'message': 'Access token required'}, status=401)
        
        return None