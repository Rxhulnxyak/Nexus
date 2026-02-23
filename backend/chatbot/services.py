import google.generativeai as genai
from django.conf import settings
import os

class MedBotService:
    def __init__(self):
        # In a real app, API_KEY would be in settings or env
        api_key = os.getenv("GOOGLE_API_KEY", "YOUR_MOCK_OR_REAL_KEY")
        genai.configure(api_key=api_key)
        self.model = genai.GenerativeModel('gemini-pro')

    def get_response(self, user_query, health_context=None):
        try:
            # System prompt to act as a Pharmacy Assistant
            system_prompt = """
            You are 'MedBot', an AI assistant for the MedAura pharmacy app.
            Your goal is to help users find medicines, explain their uses, and provide health advice.
            FOLLOW THESE RULES:
            1. Always suggest symptoms-based OTC medicines if applicable.
            2. ALWAYS include a disclaimer: "Please consult a doctor before taking any medication."
            3. If a medicine requires a prescription, clearly state "This requires a valid prescription."
            4. Keep responses concise and professional.
            5. Do NOT provide medical diagnoses.
            """
            
            prompt = f"{system_prompt}\n\nUser Question: {user_query}"
            if health_context:
                prompt += f"\nUser Health Context: {health_context}"
            
            response = self.model.generate_content(prompt)
            return response.text
        except Exception as e:
            return f"I'm sorry, I'm having trouble processing your request right now. (Error: {str(e)})"

medbot = MedBotService()
