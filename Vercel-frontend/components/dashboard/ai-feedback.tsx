"use client"

import { MessageSquare, ThumbsUp, ThumbsDown, Award, Zap, Target } from "lucide-react"

const feedbackData = {
  overallScore: 82,
  strengths: [
    { text: "Clear and structured response", icon: Target },
    { text: "Good use of specific examples", icon: Award },
    { text: "Strong communication skills", icon: MessageSquare },
  ],
  improvements: [
    { text: "Add more quantifiable metrics", priority: "high" },
    { text: "Elaborate on technical decisions", priority: "medium" },
    { text: "Mention team collaboration more", priority: "low" },
  ],
  metrics: [
    { label: "Clarity", score: 88 },
    { label: "Relevance", score: 85 },
    { label: "Depth", score: 72 },
    { label: "Confidence", score: 90 },
  ],
}

export function AIFeedback() {
  return (
    <div className="glass-card rounded-xl p-6 glow-accent">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">AI Feedback</h3>
          <p className="text-sm text-muted-foreground">Latest answer analysis</p>
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
          <Zap className="h-5 w-5 text-accent" />
        </div>
      </div>

      {/* Score Display */}
      <div className="mb-6 flex items-center gap-4">
        <div className="relative flex h-20 w-20 items-center justify-center">
          <svg className="h-full w-full -rotate-90 transform" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="40"
              stroke="currentColor"
              strokeWidth="10"
              fill="none"
              className="text-secondary"
            />
            <circle
              cx="50"
              cy="50"
              r="40"
              stroke="oklch(0.55 0.25 180)"
              strokeWidth="10"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={`${feedbackData.overallScore * 2.51} 251`}
            />
          </svg>
          <span className="absolute text-xl font-bold">
            {feedbackData.overallScore}
          </span>
        </div>
        <div className="flex-1">
          <p className="text-sm font-medium text-accent">Great Response!</p>
          <p className="text-xs text-muted-foreground">
            Your answer demonstrated strong problem-solving skills with clear examples.
          </p>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="mb-6 grid grid-cols-2 gap-3">
        {feedbackData.metrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-lg bg-secondary/30 p-3"
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-muted-foreground">{metric.label}</span>
              <span className="text-sm font-semibold">{metric.score}%</span>
            </div>
            <div className="h-1 overflow-hidden rounded-full bg-secondary">
              <div
                className="h-full rounded-full bg-accent transition-all duration-500"
                style={{ width: `${metric.score}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Strengths */}
      <div className="mb-4">
        <div className="flex items-center gap-2 mb-2">
          <ThumbsUp className="h-4 w-4 text-accent" />
          <span className="text-sm font-medium">Strengths</span>
        </div>
        <div className="space-y-2">
          {feedbackData.strengths.map((strength, idx) => (
            <div
              key={idx}
              className="flex items-center gap-2 rounded-lg bg-accent/10 px-3 py-2"
            >
              <strength.icon className="h-3.5 w-3.5 text-accent" />
              <span className="text-xs">{strength.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Improvements */}
      <div>
        <div className="flex items-center gap-2 mb-2">
          <ThumbsDown className="h-4 w-4 text-warning" />
          <span className="text-sm font-medium">Areas to Improve</span>
        </div>
        <div className="space-y-2">
          {feedbackData.improvements.map((item, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between rounded-lg bg-secondary/30 px-3 py-2"
            >
              <span className="text-xs">{item.text}</span>
              <span className={`text-[10px] font-medium uppercase ${
                item.priority === "high"
                  ? "text-destructive"
                  : item.priority === "medium"
                  ? "text-warning"
                  : "text-muted-foreground"
              }`}>
                {item.priority}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
