from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.parsers import MultiPartParser, FormParser
from .services.jd_matcher import jd_match
from .models import Resume
from .services.ats_engine import score_resume
import fitz
from .services.skill_gap import get_skill_gap
from rest_framework.permissions import IsAuthenticated, AllowAny
from .services.career_audit import full_career_audit


def extract_pdf_text(path):
    doc=fitz.open(path)
    text=''

    for page in doc:
        text += page.get_text()

    return text


class ResumeUploadView(APIView):

    # permission_classes=[IsAuthenticated]
    permission_classes=[AllowAny]

    parser_classes=[MultiPartParser,FormParser]


    def get(self,request):
        return Response({
          "message":"Upload resume using POST"
        })


    def post(self,request):

        uploaded_file=request.FILES.get('file')

        if not uploaded_file:
            return Response(
             {"error":"No file uploaded"},
             status=400
            )

        target_role=request.data.get(
         'target_role',
         'backend_developer'
        )

        resume=Resume.objects.create(
         user=request.user,
         file=uploaded_file,
         target_role=target_role
        )

        text=extract_pdf_text(
          resume.file.path
        )

        resume.extracted_text=text

        analysis=score_resume(
         text,
         target_role
        )

        resume.ats_score=analysis["ats_score"]
        resume.matched_skills=analysis["matched"]
        resume.missing_skills=analysis["missing"]

        resume.save()

        return Response({
        "message":"Resume processed",
        "target_role":target_role,
        "ats_score":analysis["ats_score"],
        "matched_skills":analysis["matched"],
        "missing_skills":analysis["missing"]
        })
        
class JDMatchView(APIView):

    permission_classes=[IsAuthenticated]


    def post(self,request):

        jd_text=request.data.get(
          "job_description"
        )

        if not jd_text:
            return Response(
             {"error":"job_description required"},
             status=400
            )


        latest_resume=Resume.objects.filter(
           user=request.user
        ).last()


        if not latest_resume:
            return Response(
             {"error":"No resume found"},
             status=404
            )


        result=jd_match(
          latest_resume.extracted_text,
          jd_text
        )


        return Response({
         "ats_match_score":
             result["match_score"],

         "matched_keywords":
             result["matched_keywords"],

         "missing_keywords":
             result["missing_keywords"]
        })

class SkillGapView(APIView):

 permission_classes=[IsAuthenticated]

 def post(self,request):

   target_role=request.data.get(
     "target_role",
     "backend_developer"
   )

   latest_resume=Resume.objects.filter(
      user=request.user
   ).last()

   if not latest_resume:
      return Response(
       {"error":"No resume found"},
       status=404
      )

   result=get_skill_gap(
      target_role,
      latest_resume.matched_skills
   )

   return Response(result)

class CareerAuditView(APIView):

 permission_classes=[IsAuthenticated]

 def post(self,request):

   target_role=request.data.get(
    "target_role",
    "backend_developer"
   )

   jd=request.data.get(
    "job_description",
    ""
   )

   resume=Resume.objects.filter(
     user=request.user
   ).last()

   if not resume:
      return Response(
       {"error":"No resume"},
       status=404
      )

   result=full_career_audit(
      resume,
      target_role,
      jd
   )

   return Response(result)