from django.http import HttpResponse

def health_check(request):
    return HttpResponse("""
        <div style="font-family: sans-serif; text-align: center; padding: 50px;">
            <h1 style="color: #1A7A4A;">💊 MedAura API is Running!</h1>
            <p style="color: #666;">The backend server is active and healthy.</p>
            <div style="margin-top: 20px;">
                <a href="/api/products/" style="color: #2ECC71; text-decoration: none; font-weight: bold; margin: 0 10px;">Products API</a>
                <a href="/admin/" style="color: #2ECC71; text-decoration: none; font-weight: bold; margin: 0 10px;">Django Admin</a>
            </div>
        </div>
    """)
