from interviews.models import InterviewQuestion


questions=[

{
"domain":"django",
"subdomain":"orm",
"difficulty":"medium",

"question":
"What is difference between select_related and prefetch_related?",

"ideal_answer":
"select_related uses joins..."
}

]


for q in questions:

 InterviewQuestion.objects.get_or_create(
   question=q["question"],
   defaults=q
 )

print("loaded")