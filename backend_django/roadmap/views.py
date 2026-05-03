from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated

from resumes.models import Resume
from resumes.services.skill_gap import get_skill_gap

from .services.generator import generate_roadmap


class RoadmapView(APIView):

 permission_classes=[IsAuthenticated]

 def post(self,request):

   target_role=request.data.get(
      "target_role",
      "backend_developer"
   )

   resume=Resume.objects.filter(
      user=request.user
   ).last()

   gap=get_skill_gap(
      target_role,
      resume.matched_skills
   )

   roadmap=generate_roadmap(
      gap["missing_skills"]
   )

   return Response({
      "missing_skills":
       gap["missing_skills"],

      "career_readiness":
       gap["career_readiness"],

      **roadmap
   })
