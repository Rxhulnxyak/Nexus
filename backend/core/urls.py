from django.contrib import admin
from django.urls import path, include
from .views import health_check

urlpatterns = [
    path('', health_check, name='health_check'),
    path('admin/', admin.site.urls),
    path('api/', include('users.urls')),
    path('api/products/', include('products.urls')),
    path('api/chat/', include('chatbot.urls')),
    path('api/orders/', include('orders.urls')),
    path('api/payments/', include('payments.urls')),
    path('api/notifications/', include('notifications.urls')),
]
