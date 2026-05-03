from django.db import models
from django.conf import settings

class SkillGapReport(models.Model):
    user=models.ForeignKey(
      settings.AUTH_USER_MODEL,
      on_delete=models.CASCADE
    )
    target_role=models.CharField(max_length=100)
    missing_skills=models.JSONField()