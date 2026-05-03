"use client"

import { TrendingUp, AlertCircle, CheckCircle2 } from "lucide-react"

const scoreBreakdown = [
  { label: "Keywords Match", score: 85, status: "good" },
  { label: "Formatting", score: 92, status: "excellent" },
  { label: "Experience Relevance", score: 78, status: "good" },
  { label: "Skills Alignment", score: 65, status: "warning" },
]

export function ATSScore() {
  const overallScore = 78

  return (
    <div className="glass-card rounded-xl p-6 glow-primary">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">ATS Compatibility</h3>
          <p className="text-sm text-muted-foreground">Resume scan results</p>
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
          <TrendingUp className="h-5 w-5 text-primary" />
        </div>
      </div>

      <div className="flex items-center gap-6">
        {/* Circular Progress */}
        <div className="relative flex h-32 w-32 flex-shrink-0 items-center justify-center">
          <svg className="h-full w-full -rotate-90 transform" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="42"
              stroke="currentColor"
              strokeWidth="8"
              fill="none"
              className="text-secondary"
            />
            <circle
              cx="50"
              cy="50"
              r="42"
              stroke="url(#gradient)"
              strokeWidth="8"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={`${overallScore * 2.64} 264`}
              className="transition-all duration-1000"
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="oklch(0.65 0.28 280)" />
                <stop offset="100%" stopColor="oklch(0.55 0.25 180)" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute text-center">
            <span className="text-3xl font-bold">{overallScore}</span>
            <span className="block text-xs text-muted-foreground">/ 100</span>
          </div>
        </div>

        {/* Score Breakdown */}
        <div className="flex-1 space-y-3">
          {scoreBreakdown.map((item) => (
            <div key={item.label} className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-1.5 text-muted-foreground">
                  {item.status === "warning" ? (
                    <AlertCircle className="h-3 w-3 text-warning" />
                  ) : (
                    <CheckCircle2 className="h-3 w-3 text-accent" />
                  )}
                  {item.label}
                </span>
                <span className="font-medium">{item.score}%</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-secondary">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    item.status === "warning"
                      ? "bg-warning"
                      : item.status === "excellent"
                      ? "bg-accent"
                      : "bg-primary"
                  }`}
                  style={{ width: `${item.score}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 rounded-lg bg-warning/10 border border-warning/20 p-3">
        <p className="text-xs text-warning flex items-center gap-2">
          <AlertCircle className="h-3.5 w-3.5 flex-shrink-0" />
          <span>Add more technical skills to improve your score by 15%</span>
        </p>
      </div>
    </div>
  )
}
