"use client"

import { useState } from "react"
import Link from "next/link"
import { 
  Star, 
  TrendingUp, 
  TrendingDown, 
  Target, 
  Lightbulb, 
  Award,
  ArrowLeft,
  ChevronRight,
  Play,
  Calendar,
  BarChart3,
  MessageSquare,
  CheckCircle2,
  XCircle,
  Clock,
  Sparkles
} from "lucide-react"
import { cn } from "@/lib/utils"

const overallFeedback = {
  overallScore: 82,
  percentile: 75,
  totalInterviews: 12,
  improvement: 15,
}

const breakdown = [
  { label: "Content Quality", score: 85, max: 100, trend: 5 },
  { label: "Communication", score: 78, max: 100, trend: 8 },
  { label: "Technical Depth", score: 88, max: 100, trend: 3 },
  { label: "Problem Solving", score: 75, max: 100, trend: 12 },
  { label: "Confidence", score: 80, max: 100, trend: -2 },
  { label: "Structure", score: 82, max: 100, trend: 6 },
]

const strengths = [
  { text: "Clear and structured responses", impact: "high" },
  { text: "Strong technical vocabulary", impact: "high" },
  { text: "Good use of STAR method", impact: "medium" },
  { text: "Maintains eye contact (video)", impact: "medium" },
  { text: "Professional tone throughout", impact: "low" },
]

const weaknesses = [
  { text: "Could provide more specific examples", priority: "high" },
  { text: "Time management needs improvement", priority: "high" },
  { text: "Add more quantifiable results", priority: "medium" },
  { text: "Reduce filler words (um, like)", priority: "medium" },
  { text: "Speak slightly slower for clarity", priority: "low" },
]

const tips = [
  { 
    title: "Practice the CAR method",
    description: "Challenge-Action-Result is effective for technical questions",
    category: "Method"
  },
  { 
    title: "Review system design fundamentals",
    description: "Focus on scalability and trade-off discussions",
    category: "Technical"
  },
  { 
    title: "Prepare 5 strong stories",
    description: "Have go-to examples for common behavioral questions",
    category: "Behavioral"
  },
  { 
    title: "Practice timing yourself",
    description: "Aim for 2-3 minutes per answer",
    category: "Delivery"
  },
]

const recentSessions = [
  { date: "Today", score: 85, questions: 5, type: "Behavioral", feedback: "Great storytelling" },
  { date: "Yesterday", score: 78, questions: 4, type: "Technical", feedback: "Good depth" },
  { date: "Mar 15", score: 92, questions: 3, type: "System Design", feedback: "Excellent structure" },
  { date: "Mar 12", score: 70, questions: 6, type: "Mixed", feedback: "Work on pacing" },
]

export default function FeedbackPage() {
  const [selectedSession, setSelectedSession] = useState(0)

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
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground">AI Feedback</h1>
            <p className="text-muted-foreground text-sm mt-0.5">Your interview performance analysis</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star
              key={star}
              className={cn(
                "w-5 h-5 transition-transform hover:scale-110 cursor-pointer",
                star <= 4 ? "fill-amber-400 text-amber-400" : "text-muted-foreground hover:text-amber-400"
              )}
            />
          ))}
          <span className="ml-2 text-sm text-muted-foreground">4.0 avg rating</span>
        </div>
      </div>

      {/* Overall Score Card */}
      <div className="glass-card rounded-xl p-6 sm:p-8 bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Main Score */}
          <div className="md:col-span-1 flex flex-col items-center justify-center">
            <div className="relative w-32 h-32">
              <svg className="w-full h-full -rotate-90">
                <circle
                  cx="64"
                  cy="64"
                  r="56"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="none"
                  className="text-secondary"
                />
                <circle
                  cx="64"
                  cy="64"
                  r="56"
                  stroke="url(#feedbackGradient)"
                  strokeWidth="8"
                  fill="none"
                  strokeLinecap="round"
                  strokeDasharray={`${overallFeedback.overallScore * 3.52} 352`}
                  className="transition-all duration-1000"
                />
                <defs>
                  <linearGradient id="feedbackGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="oklch(0.65 0.28 280)" />
                    <stop offset="100%" stopColor="oklch(0.55 0.25 180)" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-bold text-foreground">{overallFeedback.overallScore}</span>
                <span className="text-xs text-muted-foreground">/100</span>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-2">
              <Award className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Above Average</span>
            </div>
          </div>

          {/* Stats */}
          <div className="md:col-span-3 grid grid-cols-2 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-background/30 text-center">
              <TrendingUp className="w-5 h-5 text-green-400 mx-auto mb-2" />
              <p className="text-2xl font-bold text-foreground">+{overallFeedback.improvement}%</p>
              <p className="text-xs text-muted-foreground">Improvement</p>
            </div>
            <div className="p-4 rounded-xl bg-background/30 text-center">
              <BarChart3 className="w-5 h-5 text-primary mx-auto mb-2" />
              <p className="text-2xl font-bold text-foreground">Top {100 - overallFeedback.percentile}%</p>
              <p className="text-xs text-muted-foreground">Percentile</p>
            </div>
            <div className="p-4 rounded-xl bg-background/30 text-center col-span-2 sm:col-span-1">
              <MessageSquare className="w-5 h-5 text-accent mx-auto mb-2" />
              <p className="text-2xl font-bold text-foreground">{overallFeedback.totalInterviews}</p>
              <p className="text-xs text-muted-foreground">Total Sessions</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Score Breakdown */}
          <div className="glass-card rounded-xl p-5 sm:p-6">
            <h2 className="text-lg font-semibold text-foreground mb-5">Performance Breakdown</h2>
            <div className="space-y-4">
              {breakdown.map((item) => (
                <div key={item.label} className="group">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                      {item.label}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className={cn(
                        "text-xs flex items-center gap-0.5",
                        item.trend > 0 ? "text-green-400" : "text-red-400"
                      )}>
                        {item.trend > 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                        {Math.abs(item.trend)}%
                      </span>
                      <span className="font-semibold text-foreground">{item.score}%</span>
                    </div>
                  </div>
                  <div className="h-2 bg-secondary rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-500 group-hover:shadow-lg group-hover:shadow-primary/20"
                      style={{ width: `${item.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Strengths & Weaknesses */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Strengths */}
            <div className="glass-card rounded-xl p-5 sm:p-6 bg-green-500/5 border-green-500/20">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-5 h-5 text-green-500" />
                <h2 className="font-semibold text-green-400">Strengths</h2>
              </div>
              <ul className="space-y-3">
                {strengths.map((item, idx) => (
                  <li 
                    key={idx} 
                    className="flex items-start gap-3 p-2 rounded-lg hover:bg-green-500/10 transition-colors cursor-pointer group"
                  >
                    <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                        {item.text}
                      </span>
                      <span className={cn(
                        "ml-2 text-[10px] font-medium px-1.5 py-0.5 rounded",
                        item.impact === "high" && "bg-green-500/20 text-green-400",
                        item.impact === "medium" && "bg-green-500/10 text-green-400/70",
                        item.impact === "low" && "bg-green-500/5 text-green-400/50"
                      )}>
                        {item.impact}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Weaknesses */}
            <div className="glass-card rounded-xl p-5 sm:p-6 bg-amber-500/5 border-amber-500/20">
              <div className="flex items-center gap-2 mb-4">
                <TrendingDown className="w-5 h-5 text-amber-500" />
                <h2 className="font-semibold text-amber-400">Areas to Improve</h2>
              </div>
              <ul className="space-y-3">
                {weaknesses.map((item, idx) => (
                  <li 
                    key={idx} 
                    className="flex items-start gap-3 p-2 rounded-lg hover:bg-amber-500/10 transition-colors cursor-pointer group"
                  >
                    <XCircle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                        {item.text}
                      </span>
                      <span className={cn(
                        "ml-2 text-[10px] font-medium px-1.5 py-0.5 rounded",
                        item.priority === "high" && "bg-red-500/20 text-red-400",
                        item.priority === "medium" && "bg-amber-500/20 text-amber-400",
                        item.priority === "low" && "bg-amber-500/10 text-amber-400/70"
                      )}>
                        {item.priority}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* AI Tips */}
          <div className="glass-card rounded-xl p-5 sm:p-6">
            <div className="flex items-center gap-2 mb-5">
              <Lightbulb className="w-5 h-5 text-primary" />
              <h2 className="text-lg font-semibold text-foreground">AI Improvement Tips</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {tips.map((tip, idx) => (
                <div 
                  key={idx}
                  className="p-4 rounded-xl bg-secondary/30 border border-border/30 hover:border-primary/30 hover:bg-secondary/50 transition-all cursor-pointer group"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                      {tip.category}
                    </span>
                    <Target className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <h3 className="font-medium text-foreground mb-1 group-hover:text-primary transition-colors">
                    {tip.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{tip.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Recent Sessions */}
          <div className="glass-card rounded-xl p-5 sm:p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-foreground">Recent Sessions</h2>
              <Calendar className="w-4 h-4 text-muted-foreground" />
            </div>
            <div className="space-y-3">
              {recentSessions.map((session, idx) => (
                <div 
                  key={idx}
                  onClick={() => setSelectedSession(idx)}
                  className={cn(
                    "p-3 rounded-xl transition-all cursor-pointer",
                    selectedSession === idx
                      ? "bg-primary/10 border border-primary/30"
                      : "bg-secondary/30 border border-transparent hover:border-border/50 hover:bg-secondary/50"
                  )}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-foreground">{session.date}</span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-secondary text-muted-foreground">
                        {session.type}
                      </span>
                    </div>
                    <span className={cn(
                      "text-lg font-bold",
                      session.score >= 80 ? "text-green-400" : session.score >= 70 ? "text-amber-400" : "text-red-400"
                    )}>
                      {session.score}%
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{session.questions} questions</span>
                    <span>{session.feedback}</span>
                  </div>
                  {selectedSession === idx && (
                    <button className="mt-3 w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-primary/20 text-primary text-sm font-medium hover:bg-primary/30 transition-colors">
                      <Play className="w-3 h-3" />
                      View Full Session
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="glass-card rounded-xl p-5 sm:p-6 bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
            <Sparkles className="w-8 h-8 text-primary mb-3" />
            <h3 className="font-semibold text-foreground mb-2">Ready to Improve?</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Practice more interviews to boost your score and build confidence.
            </p>
            <Link 
              href="/dashboard/interview"
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-primary text-primary-foreground font-medium text-sm hover:bg-primary/90 transition-all hover:scale-105 hover:shadow-lg hover:shadow-primary/25"
            >
              <Play className="w-4 h-4" />
              Start Practice
            </Link>
          </div>

          {/* Time Stats */}
          <div className="glass-card rounded-xl p-5 sm:p-6">
            <div className="flex items-center gap-2 mb-4">
              <Clock className="w-5 h-5 text-primary" />
              <h3 className="font-semibold text-foreground">Time Stats</h3>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/30">
                <span className="text-sm text-muted-foreground">Total Practice Time</span>
                <span className="font-medium text-foreground">4h 32m</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/30">
                <span className="text-sm text-muted-foreground">Avg. per Session</span>
                <span className="font-medium text-foreground">22 min</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/30">
                <span className="text-sm text-muted-foreground">Best Day</span>
                <span className="font-medium text-foreground">Tuesday</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
