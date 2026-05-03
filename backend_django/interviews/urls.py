from django.urls import path
from .views import StartInterviewView, AnswerInterviewView,InterviewReportView

urlpatterns = [
    path("start/", StartInterviewView.as_view()),
    path("answer/", AnswerInterviewView.as_view()),
    path("report/<int:session_id>/", InterviewReportView.as_view()),
]