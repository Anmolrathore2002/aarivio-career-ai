from resumes.services.skill_gap import get_skill_gap
from resumes.services.jd_matcher import jd_match

from jobs.services.recommender import (
recommend_jobs
)

from roadmap.services.generator import (
generate_roadmap
)


def full_career_audit(
 resume,
 target_role,
 job_description
):

 gap=get_skill_gap(
   target_role,
   resume.matched_skills
 )

 if job_description:
    jd_result=jd_match(
        resume.extracted_text,
        job_description
    )
 else:
    jd_result={
        "match_score":resume.ats_score,
        "missing_keywords":[],
        "matched_keywords":[]
    }

 roadmap_skills=(
  jd_result["missing_keywords"]
  if job_description and
  jd_result["missing_keywords"]
  else gap["missing_skills"]
  )

 roadmap=generate_roadmap(
  roadmap_skills
  )

 jobs=recommend_jobs(
   resume.matched_skills
 )


 base_score=(
  jd_result["match_score"]
  if job_description
  else resume.ats_score
  )

 overall_score=min(
  100,max(0,int(base_score*0.6 +gap["career_readiness"]*0.4))
  )
 
 apply_now_roles=[
   j["role"]
   for j in jobs
   if j["fit_score"]>=60
   ]
 upskill_roles=[
   j["role"]
   for j in jobs
   if j["fit_score"]<60
   ]

 if job_description and jd_result["missing_keywords"]:
   focus_area=", ".join(
     jd_result["missing_keywords"][:3]
  )
 elif gap["missing_skills"]:
   focus_area=", ".join(
     gap["missing_skills"][:3]
   )
 else:
    focus_area="advanced projects"

 if job_description:
    summary=(
    f"You match this job at "
    f"{jd_result['match_score']}%. "
    f"Focus on {focus_area} next."
    )
 else:
    summary=(
    f"You are {overall_score}% ready for "
    f"{target_role}. Focus on "
    f"{focus_area} next."
    )
 if overall_score>=80:
   level="Job Ready"

 elif overall_score>=60:
   level="Near Ready"

 else:
   level="Upskilling Phase"
 
 if job_description:

    if jd_result["match_score"]>=80:
        confidence="High"

    elif jd_result["match_score"]>=60:
        confidence="Moderate"

    else:
        confidence="Low"

 else:
    confidence="Role Readiness"
      
 top_missing_priority=roadmap_skills[:3]
 
 next_best_role=(
  jobs[0]["role"]
  if jobs else None
  )
 
 return {
  "career_level":level,
  
  "priority_skills":top_missing_priority,
  
  "application_confidence":confidence,
  
  "best_fit_role":next_best_role,

  "audit_summary":summary,

  "overall_career_score":
  overall_score,

  "apply_now_roles":
  apply_now_roles,

  "upskill_roles":
  upskill_roles,

  "role_ats_score":
  resume.ats_score,

  "job_match_score":
  jd_result["match_score"],

  "role_missing_skills":
  gap["missing_skills"],

  "jd_missing_skills":
  jd_result["missing_keywords"],

  "jd_matched_skills":
  jd_result["matched_keywords"],

  "strengths":
  gap["strengths"],

  "career_readiness":
  gap["career_readiness"],

  "roadmap":
  roadmap,

  "recommended_jobs":
  jobs
  }