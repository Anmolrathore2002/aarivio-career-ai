from django.db import models
from django.conf import settings

class Resume(models.Model):
    user=models.ForeignKey(
      settings.AUTH_USER_MODEL,
      on_delete=models.CASCADE
    )

    target_role=models.CharField(
      max_length=100,
      default="backend_developer"
    )

    file=models.FileField(upload_to='resumes/')

    extracted_text=models.TextField(blank=True)

    ats_score=models.IntegerField(default=0)

    matched_skills=models.JSONField(
      default=list
    )

    missing_skills=models.JSONField(
      default=list
    )

    created_at=models.DateTimeField(
      auto_now_add=True
    )