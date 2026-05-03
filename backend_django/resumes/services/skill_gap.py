from resumes.skill_library import TECH_SKILLS
def normalize_skill(skill):

 return (
   skill.lower()
   .replace(" ","")
   .replace("-","")
   .strip()
 )


def get_skill_gap(
 target_role,
 matched_skills
):

 from resumes.skill_library import TECH_SKILLS

 required=TECH_SKILLS[target_role]

 matched_norm=[
  normalize_skill(x)
  for x in matched_skills
 ]

 missing=[]

 for skill in required:

   if normalize_skill(skill) not in matched_norm:
      missing.append(skill)

 matched_count=(
 len(required)-len(missing)
 )

 readiness=int(
 matched_count/
 len(required)*100
 )

 strengths=[
 s for s in required
 if s not in missing
 ]

 return{
   "missing_skills":missing,
   "career_readiness":readiness,
   "strengths":strengths
 }