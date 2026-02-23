from rest_framework import viewsets, permissions, status
from rest_framework.response import Response
from rest_framework.decorators import action
from .models import Payment
from orders.models import Order

class PaymentViewSet(viewsets.ViewSet):
    permission_classes = [permissions.IsAuthenticated]

    @action(detail=False, methods=['post'])
    def initiate(self, request):
        order_id = request.data.get('order_id')
        method = request.data.get('method', 'UPI')
        
        try:
            order = Order.objects.get(id=order_id, user=request.user)
            # MOCK PAYMENT INITIATION
            payment = Payment.objects.create(
                order=order,
                method=method,
                amount=order.total,
                status='PENDING'
            )
            return Response({
                "payment_id": payment.id,
                "amount": str(payment.amount),
                "status": payment.status,
                "gateway_url": f"https://mock-gateway.com/pay/{payment.id}"
            }, status=status.HTTP_201_CREATED)
        except Order.DoesNotExist:
            return Response({"error": "Order not found"}, status=status.HTTP_404_NOT_FOUND)

    @action(detail=True, methods=['post'])
    def verify(self, request, pk=None):
        # MOCK VERIFICATION
        payment = Payment.objects.get(id=pk)
        payment.status = 'SUCCESS'
        payment.save()
        
        # Update order status
        order = payment.order
        order.status = 'PLACED'
        order.save()
        
        return Response({"message": "Payment verified successfully", "status": "SUCCESS"})
