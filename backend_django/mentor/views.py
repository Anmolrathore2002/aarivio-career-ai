from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
# from .services.chat_engine import mentor_reply
from .services.semantic_chat import semantic_reply

class MentorChatView(APIView):

 permission_classes=[IsAuthenticated]

 def post(self,request):

   query=request.data.get(
      "message"
   )

   if not query:
      return Response(
       {"error":"message required"},
       status=400
      )

#    reply=mentor_reply(query)
   reply=semantic_reply(query)

   return Response({
    "query":query,
    "results":reply
    })