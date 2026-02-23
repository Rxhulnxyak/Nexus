from rest_framework import serializers
from .models import User, Address

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'phone', 'name', 'email', 'language', 'created_at']
        read_only_fields = ['id', 'created_at']

class AddressSerializer(serializers.ModelSerializer):
    class Meta:
        model = Address
        fields = ['id', 'user', 'label', 'line1', 'city', 'pincode', 'is_default', 'created_at']
        read_only_fields = ['id', 'user', 'created_at']

class OTPSendSerializer(serializers.Serializer):
    phone = serializers.CharField(max_length=15)

class OTPVerifySerializer(serializers.Serializer):
    phone = serializers.CharField(max_length=15)
    otp = serializers.CharField(max_length=6)
