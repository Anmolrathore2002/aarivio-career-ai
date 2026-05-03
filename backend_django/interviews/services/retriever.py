import random
from interviews.models import InterviewQuestion


def normalize_domain(domain):
    mapping = {
        "backend": "django",
        "api": "fastapi",
        "ml": "ml",
        "python": "python"
    }
    return mapping.get(domain.lower(), domain.lower())


def get_question(domain, difficulty):

    domain = normalize_domain(domain)

    qs = InterviewQuestion.objects.filter(
        domain=domain,
        difficulty=difficulty
    )

    if not qs.exists():
        qs = InterviewQuestion.objects.filter(domain=domain)

    if not qs.exists():
        qs = InterviewQuestion.objects.all()

    if not qs.exists():
        raise Exception("No questions found")

    q = random.choice(list(qs))

    return q.question
