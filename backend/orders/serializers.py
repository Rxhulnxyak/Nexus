from rest_framework import serializers
from .models import Order, OrderItem
from products.serializers import VariantSerializer

class OrderItemSerializer(serializers.ModelSerializer):
    variant_details = VariantSerializer(source='variant', read_only=True)

    class Meta:
        model = OrderItem
        fields = ['id', 'variant', 'variant_details', 'quantity', 'price_at_order']

class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True)
    
    class Meta:
        model = Order
        fields = ['id', 'user', 'address', 'status', 'total', 'placed_at', 'updated_at', 'items']
        read_only_fields = ['user', 'placed_at', 'updated_at']

    def create(self, validated_data):
        items_data = validated_data.pop('items')
        order = Order.objects.create(**validated_data)
        for item_data in items_data:
            OrderItem.objects.create(order=order, **item_data)
        return order
