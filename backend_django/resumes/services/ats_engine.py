from resumes.skill_library import TECH_SKILLS

def normalize(text):

 text=text.lower()

 replacements={
 "fast api":"fastapi",
 "postgres":"postgresql"
 }

 for k,v in replacements.items():
    text=text.replace(k,v)

 return text


def score_resume(
 text,
 target_role
):

 text=normalize(text)

 required=TECH_SKILLS[target_role]

 matched=[]
 missing=[]

 for skill in required:

   if skill in text:
      matched.append(skill)

   else:
      missing.append(skill)

 readiness=int(
 len(matched)/
 len(required)*100
 )

 return {
  "ats_score":readiness,
  "matched":matched,
  "missing":missing
 }