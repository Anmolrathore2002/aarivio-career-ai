from jobs.job_matrix import JOB_MATRIX


def recommend_jobs(user_skills):

 user_skills=[
  s.lower().strip()
  for s in user_skills
 ]

 recommendations=[]

 for role,data in JOB_MATRIX.items():

   role_skills=data["skills"]

   matched=[
      s for s in role_skills
      if s.lower() in user_skills
   ]

   core_bonus=0

   core_skills=[
   "python",
   "django",
   "fastapi",
   "postgresql",
   "docker"
   ]

   for s in matched:
      if s in core_skills:
         core_bonus +=8

   fit=min(
   100,
   int(
   (len(matched)/len(role_skills))*100
   +core_bonus
   )
   )

   missing=[
      s for s in role_skills
      if s not in matched
   ]

   if fit>=70:
      label="Apply Now"
   elif fit>=50:
      label="2 Skills Away"
   else:
      label="Needs Upskilling"

   recommendations.append({
      "role":role,
      "fit_score":fit,
      "matched_skills":matched,
      "missing_skills":missing[:5],
      "status":label,
      "level":data["level"]
   })


 recommendations=sorted(
   recommendations,
   key=lambda x:x["fit_score"],
   reverse=True
 )

 return recommendations[:5]
