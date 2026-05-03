from roadmap.data import ROADMAPS

def generate_roadmap(
 missing_skills
):

 roadmap=[]

 for skill in missing_skills:

   if skill in ROADMAPS:
      roadmap.extend(
         ROADMAPS[skill]
      )

 return {
   "30_day_plan":roadmap[:4],
   "60_day_plan":roadmap[4:8],
   "90_day_plan":roadmap[8:]
 }
