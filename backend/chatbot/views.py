from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status, permissions
from .services import medbot

class ChatBotView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        query = request.data.get('query')
        if not query:
            return Response({"error": "Query is required"}, status=status.HTTP_400_BAD_REQUEST)

        # Get response from AI service
        response_text = medbot.get_response(query)
        
        return Response({
            "response": response_text,
            "bot_name": "MedBot"
        }, status=status.HTTP_200_OK)
