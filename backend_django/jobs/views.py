from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated

from resumes.models import Resume
from .services.recommender import recommend_jobs


class JobRecommendationView(APIView):

 permission_classes=[IsAuthenticated]

 def get(self,request):

   resume=Resume.objects.filter(
      user=request.user
   ).last()

   if not resume:
      return Response(
       {"error":"No resume found"},
       status=404
      )

   jobs=recommend_jobs(
      resume.matched_skills
   )

   return Response({
      "recommended_jobs":jobs
   })