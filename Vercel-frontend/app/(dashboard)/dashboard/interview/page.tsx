"use client"

import { useState } from "react"
import Link from "next/link"
import { 
  Mic, 
  MicOff, 
  Send, 
  RefreshCw, 
  ChevronRight, 
  Sparkles,
  ArrowLeft,
  Play,
  Pause,
  Clock,
  Target,
  CheckCircle2,
  AlertCircle,
  Video,
  VideoOff
} from "lucide-react"
import { cn } from "@/lib/utils"

const categories = [
  { id: "all", label: "All Questions", count: 45 },
  { id: "behavioral", label: "Behavioral", count: 15 },
  { id: "technical", label: "Technical", count: 18 },
  { id: "system", label: "System Design", count: 8 },
  { id: "coding", label: "Coding", count: 4 },
]

const interviewQuestions = [
  {
    id: 1,
    category: "behavioral",
    difficulty: "medium",
    question: "Tell me about a time when you had to work with a difficult team member. How did you handle the situation?",
    tips: ["Use STAR method", "Focus on resolution", "Show emotional intelligence"],
    timeLimit: 3,
  },
  {
    id: 2,
    category: "technical",
    difficulty: "hard",
    question: "Explain the difference between REST and GraphQL APIs. When would you choose one over the other?",
    tips: ["Compare pros/cons", "Give real examples", "Mention performance"],
    timeLimit: 5,
  },
  {
    id: 3,
    category: "system",
    difficulty: "hard",
    question: "How would you design a URL shortening service like bit.ly?",
    tips: ["Start with requirements", "Discuss scalability", "Consider edge cases"],
    timeLimit: 10,
  },
  {
    id: 4,
    category: "behavioral",
    difficulty: "easy",
    question: "What is your greatest professional achievement and why?",
    tips: ["Be specific", "Quantify results", "Show impact"],
    timeLimit: 3,
  },
  {
    id: 5,
    category: "technical",
    difficulty: "medium",
    question: "Explain how React's Virtual DOM works and why it improves performance.",
    tips: ["Explain diffing algorithm", "Compare to real DOM", "Mention reconciliation"],
    timeLimit: 4,
  },
]

const pastSessions = [
  { date: "Today", questions: 5, avgScore: 85, duration: "25 min" },
  { date: "Yesterday", questions: 8, avgScore: 78, duration: "42 min" },
  { date: "Mar 15", questions: 3, avgScore: 92, duration: "15 min" },
]

export default function InterviewPage() {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answer, setAnswer] = useState("")
  const [isRecording, setIsRecording] = useState(false)
  const [isVideoOn, setIsVideoOn] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isPracticing, setIsPracticing] = useState(false)
  const [timer, setTimer] = useState(0)

  const filteredQuestions = selectedCategory === "all"
    ? interviewQuestions
    : interviewQuestions.filter(q => q.category === selectedCategory)

  const question = filteredQuestions[currentQuestion] || filteredQuestions[0]

  const handleSubmit = () => {
    if (!answer.trim()) return
    setIsSubmitting(true)
    setTimeout(() => {
      setIsSubmitting(false)
      setAnswer("")
      if (currentQuestion < filteredQuestions.length - 1) {
        setCurrentQuestion(prev => prev + 1)
      }
    }, 1500)
  }

  const nextQuestion = () => {
    setCurrentQuestion((prev) => (prev + 1) % filteredQuestions.length)
    setAnswer("")
  }

  const startPractice = () => {
    setIsPracticing(true)
    setTimer(0)
    const interval = setInterval(() => {
      setTimer(prev => prev + 1)
    }, 1000)
    return () => clearInterval(interval)
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className="space-y-6 lg:space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Link 
            href="/dashboard"
            className="w-10 h-10 rounded-lg bg-secondary/50 flex items-center justify-center hover:bg-secondary transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-muted-foreground" />
          </Link>
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground">AI Interview Practice</h1>
            <p className="text-muted-foreground text-sm mt-0.5">Practice with AI-powered mock interviews</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/20">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs font-medium text-green-500">AI Ready</span>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => {
              setSelectedCategory(cat.id)
              setCurrentQuestion(0)
            }}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all whitespace-nowrap",
              selectedCategory === cat.id
                ? "bg-primary text-primary-foreground"
                : "bg-secondary/50 text-muted-foreground hover:text-foreground hover:bg-secondary"
            )}
          >
            {cat.label}
            <span className={cn(
              "text-xs px-1.5 py-0.5 rounded-full",
              selectedCategory === cat.id
                ? "bg-primary-foreground/20 text-primary-foreground"
                : "bg-muted text-muted-foreground"
            )}>
              {cat.count}
            </span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Interview Panel */}
        <div className="lg:col-span-2 space-y-6">
          {/* Video/Recording Area */}
          <div className="glass-card rounded-xl overflow-hidden">
            <div className="aspect-video bg-gradient-to-br from-secondary to-muted relative">
              {isVideoOn ? (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-24 h-24 rounded-full bg-primary/20 mx-auto mb-4 flex items-center justify-center">
                      <Video className="w-12 h-12 text-primary" />
                    </div>
                    <p className="text-muted-foreground">Camera preview would appear here</p>
                  </div>
                </div>
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-24 h-24 rounded-full bg-muted mx-auto mb-4 flex items-center justify-center">
                      <VideoOff className="w-12 h-12 text-muted-foreground" />
                    </div>
                    <p className="text-muted-foreground text-sm">Camera is off</p>
                    <button 
                      onClick={() => setIsVideoOn(true)}
                      className="mt-3 text-primary text-sm hover:underline"
                    >
                      Turn on camera
                    </button>
                  </div>
                </div>
              )}

              {/* Timer Overlay */}
              {isPracticing && (
                <div className="absolute top-4 right-4 flex items-center gap-2 px-3 py-1.5 rounded-lg bg-background/80 backdrop-blur-sm">
                  <Clock className="w-4 h-4 text-primary" />
                  <span className="text-sm font-mono font-medium text-foreground">{formatTime(timer)}</span>
                </div>
              )}

              {/* Controls */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-3">
                <button
                  onClick={() => setIsVideoOn(!isVideoOn)}
                  className={cn(
                    "w-12 h-12 rounded-full flex items-center justify-center transition-all",
                    isVideoOn 
                      ? "bg-secondary text-foreground hover:bg-secondary/80" 
                      : "bg-destructive/20 text-destructive hover:bg-destructive/30"
                  )}
                >
                  {isVideoOn ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
                </button>
                <button
                  onClick={() => setIsRecording(!isRecording)}
                  className={cn(
                    "w-12 h-12 rounded-full flex items-center justify-center transition-all",
                    isRecording
                      ? "bg-red-500 text-white animate-pulse"
                      : "bg-secondary text-foreground hover:bg-secondary/80"
                  )}
                >
                  {isRecording ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                </button>
                <button
                  onClick={() => isPracticing ? setIsPracticing(false) : startPractice()}
                  className={cn(
                    "w-12 h-12 rounded-full flex items-center justify-center transition-all",
                    isPracticing
                      ? "bg-amber-500 text-white"
                      : "bg-primary text-primary-foreground hover:bg-primary/90"
                  )}
                >
                  {isPracticing ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
                </button>
              </div>
            </div>
          </div>

          {/* Question Card */}
          <div className="glass-card rounded-xl p-5 sm:p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <span className={cn(
                  "text-xs font-medium px-3 py-1 rounded-full",
                  question.category === "behavioral" && "bg-blue-500/20 text-blue-400",
                  question.category === "technical" && "bg-primary/20 text-primary",
                  question.category === "system" && "bg-amber-500/20 text-amber-400",
                  question.category === "coding" && "bg-green-500/20 text-green-400"
                )}>
                  {question.category.charAt(0).toUpperCase() + question.category.slice(1)}
                </span>
                <span className={cn(
                  "text-xs font-medium px-2 py-0.5 rounded-full",
                  question.difficulty === "easy" && "bg-green-500/10 text-green-400",
                  question.difficulty === "medium" && "bg-amber-500/10 text-amber-400",
                  question.difficulty === "hard" && "bg-red-500/10 text-red-400"
                )}>
                  {question.difficulty}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground">
                  {currentQuestion + 1}/{filteredQuestions.length}
                </span>
                <button
                  onClick={nextQuestion}
                  className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors"
                >
                  <RefreshCw className="w-4 h-4 text-muted-foreground hover:text-foreground" />
                </button>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-secondary/50 border border-border/30 mb-4">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-xs text-primary font-medium">AI Generated Question</span>
                <span className="text-xs text-muted-foreground ml-auto">
                  <Clock className="w-3 h-3 inline mr-1" />
                  {question.timeLimit} min recommended
                </span>
              </div>
              <p className="text-foreground leading-relaxed">{question.question}</p>
            </div>

            {/* Tips */}
            <div className="flex flex-wrap gap-2 mb-4">
              {question.tips.map((tip, idx) => (
                <span key={idx} className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary">
                  {tip}
                </span>
              ))}
            </div>

            {/* Answer Input */}
            <div className="space-y-4">
              <textarea
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                placeholder="Type your answer here or use voice input..."
                className="w-full h-32 p-4 rounded-xl bg-secondary/30 border border-border/30 text-sm text-foreground placeholder:text-muted-foreground resize-none focus:outline-none focus:border-primary/50 transition-colors"
              />

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <button
                  onClick={() => setIsRecording(!isRecording)}
                  className={cn(
                    "flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all",
                    isRecording
                      ? "bg-red-500/20 text-red-400 border border-red-500/30"
                      : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80"
                  )}
                >
                  {isRecording ? (
                    <>
                      <MicOff className="w-4 h-4" />
                      Stop Recording
                    </>
                  ) : (
                    <>
                      <Mic className="w-4 h-4" />
                      Voice Input
                    </>
                  )}
                </button>

                <div className="flex items-center gap-2">
                  <button
                    onClick={nextQuestion}
                    className="flex items-center gap-1 px-4 py-2.5 rounded-xl text-sm text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                  >
                    Skip
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleSubmit}
                    disabled={!answer.trim() || isSubmitting}
                    className={cn(
                      "flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-medium transition-all",
                      answer.trim() && !isSubmitting
                        ? "bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-105 hover:shadow-lg hover:shadow-primary/25"
                        : "bg-secondary text-muted-foreground cursor-not-allowed"
                    )}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Submit Answer
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Practice Stats */}
          <div className="glass-card rounded-xl p-5 sm:p-6">
            <h2 className="font-semibold text-foreground mb-4">Today&apos;s Progress</h2>
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-lg bg-secondary/30 text-center">
                <p className="text-2xl font-bold text-foreground">5</p>
                <p className="text-xs text-muted-foreground">Questions</p>
              </div>
              <div className="p-3 rounded-lg bg-secondary/30 text-center">
                <p className="text-2xl font-bold text-primary">85%</p>
                <p className="text-xs text-muted-foreground">Avg Score</p>
              </div>
              <div className="p-3 rounded-lg bg-secondary/30 text-center">
                <p className="text-2xl font-bold text-foreground">25</p>
                <p className="text-xs text-muted-foreground">Minutes</p>
              </div>
              <div className="p-3 rounded-lg bg-secondary/30 text-center">
                <p className="text-2xl font-bold text-green-400">+12%</p>
                <p className="text-xs text-muted-foreground">Improvement</p>
              </div>
            </div>
          </div>

          {/* Past Sessions */}
          <div className="glass-card rounded-xl p-5 sm:p-6">
            <h2 className="font-semibold text-foreground mb-4">Recent Sessions</h2>
            <div className="space-y-3">
              {pastSessions.map((session, idx) => (
                <div 
                  key={idx}
                  className="flex items-center justify-between p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors cursor-pointer group"
                >
                  <div>
                    <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                      {session.date}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {session.questions} questions | {session.duration}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className={cn(
                      "text-lg font-bold",
                      session.avgScore >= 80 ? "text-green-400" : "text-amber-400"
                    )}>
                      {session.avgScore}%
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Tips */}
          <div className="glass-card rounded-xl p-5 sm:p-6 bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
            <div className="flex items-center gap-2 mb-3">
              <Target className="w-5 h-5 text-primary" />
              <h3 className="font-semibold text-foreground">Interview Tips</h3>
            </div>
            <ul className="space-y-2">
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                Use the STAR method for behavioral questions
              </li>
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                Think out loud during technical problems
              </li>
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <AlertCircle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                Ask clarifying questions before answering
              </li>
            </ul>
            <Link 
              href="/dashboard/feedback"
              className="inline-flex items-center gap-1 text-sm text-primary font-medium mt-4 hover:underline"
            >
              View Detailed Feedback
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
