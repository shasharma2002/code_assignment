from django.urls import path
from . import views

urlpatterns = [
    path('register/', views.register, name='register'),
    path('login/', views.login, name='login'),
    path('mfa/setup/', views.mfa_setup, name='mfa_setup'),
    path('mfa/setup/verify/', views.mfa_setup_verify, name='mfa_setup_verify'),
    path('mfa/verify/', views.mfa_verify, name='mfa_verify'),
    path('user/profile/', views.user_profile, name='user_profile'),
    path('logout/', views.logout, name='logout'),
]