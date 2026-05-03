"use client"

import { useState } from "react"
import { Mic, Send, RefreshCw, Sparkles, Clock, Target } from "lucide-react"
import { Button } from "@/components/ui/button"

const interviewQuestions = [
  {
    id: 1,
    question: "Tell me about a time when you had to lead a team through a challenging project. What was your approach?",
    category: "Behavioral",
    difficulty: "Medium",
    timeLimit: "3-5 min",
  },
  {
    id: 2,
    question: "How would you design a scalable notification system for millions of users?",
    category: "System Design",
    difficulty: "Hard",
    timeLimit: "15-20 min",
  },
  {
    id: 3,
    question: "What&apos;s the difference between REST and GraphQL? When would you choose one over the other?",
    category: "Technical",
    difficulty: "Easy",
    timeLimit: "2-3 min",
  },
]

export function InterviewPanel() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answer, setAnswer] = useState("")
  const [isRecording, setIsRecording] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const question = interviewQuestions[currentQuestion]

  const handleSubmit = () => {
    if (!answer.trim()) return
    setIsSubmitting(true)
    setTimeout(() => {
      setIsSubmitting(false)
      setAnswer("")
    }, 1500)
  }

  const nextQuestion = () => {
    setCurrentQuestion((prev) => (prev + 1) % interviewQuestions.length)
    setAnswer("")
  }

  return (
    <div className="glass-card rounded-xl p-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">AI Interview Practice</h3>
          <p className="text-sm text-muted-foreground">
            Practice with AI-generated questions
          </p>
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
          <Target className="h-5 w-5 text-primary" />
        </div>
      </div>

      {/* Question Card */}
      <div className="mb-4 rounded-lg border border-border/50 bg-secondary/20 p-4">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-primary/20 px-2.5 py-0.5 text-xs font-medium text-primary">
            {question.category}
          </span>
          <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
            question.difficulty === "Hard"
              ? "bg-destructive/20 text-destructive"
              : question.difficulty === "Medium"
              ? "bg-warning/20 text-warning"
              : "bg-accent/20 text-accent"
          }`}>
            {question.difficulty}
          </span>
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            <Clock className="h-3 w-3" />
            {question.timeLimit}
          </span>
        </div>
        <p className="text-sm leading-relaxed">{question.question}</p>
      </div>

      {/* Answer Input */}
      <div className="mb-4">
        <div className="relative">
          <textarea
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="Type your answer here or use voice recording..."
            className="min-h-[120px] w-full resize-none rounded-lg border border-border/50 bg-input/50 p-4 pr-12 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
          <button
            onClick={() => setIsRecording(!isRecording)}
            className={`absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full transition-all ${
              isRecording
                ? "bg-destructive text-destructive-foreground animate-pulse"
                : "bg-secondary hover:bg-secondary/80"
            }`}
          >
            <Mic className="h-4 w-4" />
          </button>
        </div>
        {isRecording && (
          <p className="mt-2 text-xs text-destructive animate-pulse">
            Recording in progress...
          </p>
        )}
      </div>

      {/* Actions */}
      <div className="flex flex-wrap items-center gap-3">
        <Button
          onClick={handleSubmit}
          disabled={!answer.trim() || isSubmitting}
          className="flex-1 sm:flex-none"
        >
          {isSubmitting ? (
            <>
              <Sparkles className="mr-2 h-4 w-4 animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              <Send className="mr-2 h-4 w-4" />
              Submit Answer
            </>
          )}
        </Button>
        <Button variant="outline" onClick={nextQuestion}>
          <RefreshCw className="mr-2 h-4 w-4" />
          Next Question
        </Button>
      </div>

      {/* Progress */}
      <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
        <span>Question {currentQuestion + 1} of {interviewQuestions.length}</span>
        <div className="flex gap-1">
          {interviewQuestions.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentQuestion(idx)}
              className={`h-2 w-2 rounded-full transition-all ${
                idx === currentQuestion
                  ? "bg-primary w-4"
                  : idx < currentQuestion
                  ? "bg-accent"
                  : "bg-secondary"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
