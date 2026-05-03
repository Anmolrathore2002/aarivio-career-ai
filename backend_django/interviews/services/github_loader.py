import os
import re
from interviews.models import InterviewQuestion


# ---------- PATH ----------
def get_base_path():
    return os.path.join(os.getcwd(), "interview_datasets")


# ---------- CLEAN TEXT ----------
def clean_text(text):
    return text.strip().replace("\n", " ").replace("  ", " ")


# ---------- DOMAIN DETECTION ----------

def detect_domain(path):

    filename = path.lower().split("/")[-1]  # only file name

    if "django" in filename:
        return "django"
    elif "fastapi" in filename:
        return "fastapi"
    elif "python" in filename:
        return "python"
    elif "system" in filename:
        return "system_design"
    elif "devops" in filename:
        return "devops"
    elif "sql" in filename:
        return "sql"
    elif "ml" in filename or "machine" in filename:
        return "ml"

    return "general"

# ---------- DIFFICULTY ----------
def detect_difficulty(text):

    t = text.lower()

    if any(x in t for x in ["design", "scale", "architecture"]):
        return "hard"

    elif any(x in t for x in ["difference", "explain", "what is"]):
        return "medium"

    return "easy"


# ---------- QUESTION EXTRACTION ----------
def extract_questions(text):

    questions = []
    lines = text.split("\n")

    for line in lines:

        line = line.strip()

        # Markdown headings
        if line.startswith("#"):
            q = re.sub(r"#+", "", line).strip()

            if len(q) > 15:
                questions.append(q)

        # Lines with question mark
        elif "?" in line and len(line) > 15:
            questions.append(line)

        # Explain / What / How style
        elif line.lower().startswith(("what", "how", "why", "explain")):
            if len(line) > 15:
                questions.append(line)

    return list(set(questions))  # remove duplicates


# ---------- MAIN LOADER ----------
def load_github_questions():

    base_path = get_base_path()

    if not os.path.exists(base_path):
        print("❌ Folder not found:", base_path)
        return

    total_files = 0
    total_questions = 0
    saved = 0

    for root, _, files in os.walk(base_path):

        for file in files:

            if not file.endswith(".md"):
                continue

            total_files += 1

            path = os.path.join(root, file)

            print(f"\n📄 Processing: {path}")

            try:
                with open(path, "r", encoding="utf-8") as f:
                    text = f.read()
            except Exception as e:
                print("❌ Error reading:", e)
                continue

            domain = detect_domain(path)

            questions = extract_questions(text)

            print(f"   → Found {len(questions)} questions")

            total_questions += len(questions)

            for q in questions:

                q = clean_text(q)

                if len(q) < 20:
                    continue

                try:

                    obj, created = InterviewQuestion.objects.get_or_create(
                        question=q,
                        defaults={
                            "domain": domain,
                            "subdomain": file,
                            "difficulty": detect_difficulty(q),
                            "source": "github"
                        }
                    )

                    if created:
                        saved += 1

                except Exception as e:
                    print("❌ Save error:", e)
                    continue

    print("\n✅ DONE")
    print(f"Files scanned: {total_files}")
    print(f"Questions found: {total_questions}")
    print(f"Questions saved: {saved}")