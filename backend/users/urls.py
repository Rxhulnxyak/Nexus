from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import SendOTPView, VerifyOTPView, UserViewSet, AddressViewSet

router = DefaultRouter()
router.register(r'profile', UserViewSet, basename='user')
router.register(r'addresses', AddressViewSet, basename='address')

urlpatterns = [
    path('auth/otp/send/', SendOTPView.as_view(), name='otp_send'),
    path('auth/otp/verify/', VerifyOTPView.as_view(), name='otp_verify'),
    path('', include(router.urls)),
]
