from django.urls import path
from .views import ResumeUploadView,JDMatchView,SkillGapView,CareerAuditView

urlpatterns = [
   path('upload/', ResumeUploadView.as_view()),
   path('jd-match/',JDMatchView.as_view()),
   path('skill-gap/',SkillGapView.as_view()),
   path('career-audit/',CareerAuditView.as_view()),

]