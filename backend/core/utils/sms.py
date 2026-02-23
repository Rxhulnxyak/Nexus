import logging
import requests
from django.conf import settings

logger = logging.getLogger(__name__)

class SMSService:
    @staticmethod
    def send_otp(phone, otp):
        """
        Sends OTP to the provided phone number.
        In production, integrated with Twilio, 2Factor, or Firebase.
        """
        message = f"Your MedAura verification code is: {otp}. Valid for 5 minutes. Please do not share this code."
        
        # MOCK LOGGING
        logger.info(f"SMS TO {phone}: {message}")
        print(f"DEBUG SMS: Sending {otp} to {phone}")
        
        # PRO PRODUCTION EXAMPLE (Twilio):
        # from twilio.rest import Client
        # client = Client(settings.TWILIO_SID, settings.TWILIO_TOKEN)
        # client.messages.create(body=message, from_=settings.TWILIO_PHONE, to=phone)
        
        return True

    @staticmethod
    def send_order_update(phone, order_id, status):
        message = f"Your MedAura order {order_id} is now {status}. Track here: https://medaura.app/track/{order_id}"
        logger.info(f"SMS TO {phone}: {message}")
        return True
