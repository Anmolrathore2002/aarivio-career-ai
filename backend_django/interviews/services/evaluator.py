import json
from mentor.services.llm_engine import llm_generate


def evaluate_answer(question, answer):

    prompt = f"""
You are a senior technical interviewer.

Evaluate this answer.

Question:
{question}

Candidate Answer:
{answer}

Return ONLY valid JSON (no markdown):

{{
 "score": 0-10,
 "strengths": [],
 "weaknesses": [],
 "improvements": []
}}
"""

    raw = llm_generate(prompt)

    try:
        # clean markdown if present
        cleaned = raw.replace("```json", "").replace("```", "").strip()

        data = json.loads(cleaned)

        return data

    except Exception as e:
        return {
            "score": 5,
            "strengths": ["Could not parse properly"],
            "weaknesses": ["LLM formatting issue"],
            "improvements": ["Retry evaluation"]
        }