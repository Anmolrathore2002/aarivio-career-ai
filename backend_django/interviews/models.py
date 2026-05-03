from django.db import models
from django.conf import settings


DIFFICULTY_CHOICES=[
("easy","Easy"),
("medium","Medium"),
("hard","Hard")
]


DOMAIN_CHOICES=[
("backend","Backend"),
("python","Python"),
("django","Django"),
("fastapi","FastAPI"),
("sql","SQL"),
("system_design","System Design"),
("ml","Machine Learning"),
("data_science","Data Science"),
("devops","DevOps"),
("behavioral","Behavioral")
]


class InterviewQuestion(
 models.Model
):

 domain=models.CharField(
   max_length=50,
   choices=DOMAIN_CHOICES
 )

 subdomain=models.CharField(
   max_length=100,
   db_index=True
 )

 difficulty=models.CharField(
   max_length=20,
   choices=DIFFICULTY_CHOICES,
   db_index=True
 )

 question=models.TextField(
   unique=True
 )

 ideal_answer=models.TextField(
   blank=True,
   null=True
 )

 tags=models.JSONField(
   default=list
 )

 source=models.CharField(
   max_length=100,
   default="github"
 )

 embeddings=models.JSONField(
   blank=True,
   null=True
 )

 times_asked=models.IntegerField(
   default=0
 )

 created_at=models.DateTimeField(
   auto_now_add=True
 )


 class Meta:

   indexes=[
     models.Index(
      fields=["domain","difficulty"]
     )
   ]


 def __str__(self):
   return self.question[:70]

class InterviewSession(models.Model):

    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)

    domain = models.CharField(max_length=50)

    difficulty = models.CharField(max_length=20)

    current_question = models.TextField()

    last_score = models.IntegerField(default=0)

    total_score = models.IntegerField(default=0)

    questions_asked = models.IntegerField(default=0)

    weak_topics = models.JSONField(default=list)

    strong_topics = models.JSONField(default=list)

    is_active = models.BooleanField(default=True)

    created_at = models.DateTimeField(auto_now_add=True)