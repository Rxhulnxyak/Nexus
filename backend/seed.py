import os
import django
from decimal import Decimal

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'core.settings')
django.setup()

from products.models import Category, Product, ProductVariant

def seed_data():
    # Categories
    medicine, _ = Category.objects.get_or_create(name='Medicine', slug='medicine')
    wellness, _ = Category.objects.get_or_create(name='Wellness', slug='wellness')
    skin, _ = Category.objects.get_or_create(name='Skin Care', slug='skin-care')

    # Products
    p1, _ = Product.objects.get_or_create(
        name='Paracetamol 500mg',
        category=medicine,
        defaults={
            'description': 'Effective pain reliever and fever reducer.',
            'rx_required': False,
            'brand': 'MedLife',
            'mrp': Decimal('40.00'),
            'selling_price': Decimal('32.00')
        }
    )
    ProductVariant.objects.get_or_create(product=p1, name='10 Tablets Strip', sku='PARA500-10', defaults={'price': Decimal('32.00'), 'stock': 100})

    p2, _ = Product.objects.get_or_create(
        name='Amoxicillin 250mg',
        category=medicine,
        defaults={
            'description': 'Antibiotic for bacterial infections.',
            'rx_required': True,
            'brand': 'SafePharm',
            'mrp': Decimal('120.00'),
            'selling_price': Decimal('95.00')
        }
    )
    ProductVariant.objects.get_or_create(product=p2, name='6 Capsules Strip', sku='AMOX250-6', defaults={'price': Decimal('95.00'), 'stock': 50})

    print("Seeding completed successfully!")

if __name__ == '__main__':
    seed_data()
