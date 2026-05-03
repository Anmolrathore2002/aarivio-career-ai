from rest_framework.generics import CreateAPIView
from .serializers import RegisterSerializer
from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.generics import UpdateAPIView
from .models import User


class RegisterView(CreateAPIView):
    serializer_class=RegisterSerializer

class ProfileView(APIView):
    permission_classes=[IsAuthenticated]

    def get(self,request):
        return Response({
            "username":request.user.username,
            "email":request.user.email,
            "target_role":request.user.target_role,
            "skills":request.user.skills
        })
        
        

class ProfileUpdateView(UpdateAPIView):
    queryset=User.objects.all()
    serializer_class=RegisterSerializer