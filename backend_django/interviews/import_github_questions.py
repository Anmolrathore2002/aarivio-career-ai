import os
import re

from interviews.models import InterviewQuestion


BASE_DIR="interview_datasets"


def detect_domain(text):

 text=text.lower()

 if any(
 x in text for x in
 ["django","orm"]
 ):
   return "django"


 if any(
 x in text for x in
 ["fastapi","api"]
 ):
   return "fastapi"


 if any(
 x in text for x in
 ["python"]
 ):
   return "python"


 if any(
 x in text for x in
 ["sql","database"]
 ):
   return "sql"


 if any(
 x in text for x in
 ["docker","kubernetes"]
 ):
   return "devops"


 if any(
 x in text for x in
 ["machine learning",
  "tensorflow"]
 ):
   return "ml"


 if any(
 x in text for x in
 ["system design"]
 ):
   return "system_design"


 return "backend"



def detect_difficulty(q):

 q=q.lower()

 if any(
 x in q for x in
 [
 "difference",
 "what is",
 "define"
 ]
 ):
   return "easy"

 if any(
 x in q for x in
 [
 "design",
 "scale",
 "optimize"
 ]
 ):
   return "hard"

 return "medium"



count=0


for root,dirs,files in os.walk(BASE_DIR):

 for file in files:

   if file.endswith(
    (".md",".txt")
   ):

      path=os.path.join(
       root,
       file
      )

      try:

       with open(
         path,
         encoding="utf-8",
         errors="ignore"
       ) as f:

           text=f.read()


       questions=re.findall(
         r'[^.\n]+\?',
         text
       )


       for q in questions:

         q=q.strip()

         if len(q)<20:
            continue


         InterviewQuestion.objects.get_or_create(

          question=q,

          defaults={

           "domain":
            detect_domain(q),

           "subdomain":
            "general",

           "difficulty":
            detect_difficulty(q),

           "ideal_answer":"",

           "source":"github"

          }

         )

         count+=1


      except Exception as e:
          print(
           f"skip {file}"
          )


print(
f"{count} questions imported"
)
