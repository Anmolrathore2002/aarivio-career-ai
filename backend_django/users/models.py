from django.contrib.auth.models import AbstractUser
from django.db import models

class User(AbstractUser):
    target_role=models.CharField(max_length=100,null=True,blank=True)
    skills=models.TextField(null=True,blank=True)
    experience_years=models.IntegerField(default=0)