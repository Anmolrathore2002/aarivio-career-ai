from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated

from interviews.models import InterviewSession
from interviews.services.retriever import get_question
from interviews.services.evaluator import evaluate_answer
from interviews.services.adaptive import next_difficulty
from mentor.services.semantic_chat import semantic_reply

from resumes.models import Resume

class StartInterviewView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        domain = request.data.get("domain", "backend")
        difficulty = request.data.get("difficulty", "easy")

        # 🔥 GET USER RESUME
        resume = Resume.objects.filter(user=request.user).last()

        focus_area = domain

        if resume and resume.missing_skills:
            # pick weak skill
            focus_area = resume.missing_skills[0]

        question = get_question(focus_area, difficulty)

        session = InterviewSession.objects.create(
            user=request.user,
            domain=focus_area,
            difficulty=difficulty,
            current_question=question
        )

        return Response({
            "session_id": session.id,
            "focus_area": focus_area,
            "question": question
        })

class AnswerInterviewView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        session_id = request.data.get("session_id")
        answer = request.data.get("answer")

        session = InterviewSession.objects.get(id=session_id)

        result = evaluate_answer(
            session.current_question,
            answer
        )

        # ⚠️ extract score (basic for now)
        try:
            # score = int(result.split("score")[1][0])
            score = result.get("score", 5)
        except:
            score = 5
            
        # 🔥 Learning Tip Logic
        learning_tip = ""

        if score < 5:
            learning_tip = f"You need to improve in {session.domain}"

        elif score < 7:
            learning_tip = f"You have basic understanding of {session.domain}, but need more depth"

        else:
            learning_tip = f"Good performance in {session.domain}, try harder questions"

        # 🔥 Mentor Advice (AI)
        mentor_advice = semantic_reply(
            f"How to improve skills in {session.domain}"
        )
        
        session.last_score = score
        session.total_score += score
        session.questions_asked += 1
    
        # adaptive difficulty
        session.difficulty = next_difficulty(
            session.difficulty,
            score
        )

        # next question
        next_q = get_question(
            session.domain,
            session.difficulty
        )

        session.current_question = next_q
        session.save()

        return Response({
            "score": score,
            "strengths": result.get("strengths", []),
            "weaknesses": result.get("weaknesses", []),
            "improvements": result.get("improvements", []),

            "learning_tip": learning_tip,
            "mentor_advice": mentor_advice,

            "next_question": next_q,
            "difficulty": session.difficulty
        })
class InterviewReportView(APIView):

    def get(self, request, session_id):

        session = InterviewSession.objects.get(id=session_id)

        avg_score = 0
        if session.questions_asked > 0:
            avg_score = session.total_score / session.questions_asked

        return Response({
            "average_score": avg_score,
            "questions_attempted": session.questions_asked,
            "weak_areas": session.weak_topics[:5],
            "strong_areas": session.strong_topics[:5]
        })