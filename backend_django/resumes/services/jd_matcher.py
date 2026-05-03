import re

def normalize(text):
    text=text.lower()
    text=re.sub(r'[^a-z0-9\\s]', ' ', text)
    text=' '.join(text.split())

    text=text.replace("fast api","fastapi")
    text=text.replace("machine learning","machine_learning")
    text=text.replace("power bi","power_bi")
    text=text.replace("rest api","rest_api")

    return text


def jd_match(resume_text,jd_text):

    resume_text=normalize(resume_text)
    jd_text=normalize(jd_text)

    skills=[
      "python",
      "django",
      "fastapi",
      "postgresql",
      "redis",
      "docker",
      "celery",
      "machine_learning",
      "power_bi",
      "sql",
      "git",
      "linux",
      "rest_api"
    ]

    matched=[]
    missing=[]

    for skill in skills:

        if skill in jd_text:

            if skill in resume_text:
                matched.append(skill)

            else:
                missing.append(skill)

    score=int(
      len(matched)/
      (len(matched)+len(missing))*100
    ) if (matched or missing) else 0

    return {
      "match_score":score,
      "matched_keywords":matched,
      "missing_keywords":missing
    }