"use client"

import { useState } from "react"
import Link from "next/link"
import { 
  ArrowLeft, 
  TrendingUp, 
  CheckCircle2, 
  AlertCircle, 
  Info,
  RefreshCw,
  Download,
  FileText,
  Sparkles,
  ChevronRight,
  Target,
  Zap
} from "lucide-react"
import { cn } from "@/lib/utils"

const scoreBreakdown = [
  { label: "Keywords Match", score: 92, status: "excellent", description: "Your resume contains relevant industry keywords" },
  { label: "Format & Structure", score: 85, status: "good", description: "Clean formatting that ATS systems can parse" },
  { label: "Experience Alignment", score: 78, status: "good", description: "Work history matches target role requirements" },
  { label: "Skills Relevance", score: 88, status: "excellent", description: "Technical skills are well-represented" },
  { label: "Education & Certs", score: 90, status: "excellent", description: "Qualifications are clearly stated" },
  { label: "Contact Information", score: 100, status: "excellent", description: "All contact details are present and valid" },
]

const suggestions = [
  { type: "success", text: "Strong action verbs used throughout", impact: "high" },
  { type: "success", text: "ATS-friendly formatting detected", impact: "high" },
  { type: "warning", text: "Consider adding more quantifiable achievements", impact: "medium" },
  { type: "warning", text: "Add 2-3 more industry-specific keywords", impact: "medium" },
  { type: "info", text: "Your resume length is optimal (1-2 pages)", impact: "low" },
]

const comparisons = [
  { role: "Frontend Developer", match: 85, applications: 45000 },
  { role: "Full Stack Engineer", match: 78, applications: 38000 },
  { role: "React Developer", match: 92, applications: 28000 },
]

export default function ATSScorePage() {
  const [overallScore] = useState(85)
  const [isRefreshing, setIsRefreshing] = useState(false)

  const handleRefresh = () => {
    setIsRefreshing(true)
    setTimeout(() => setIsRefreshing(false), 2000)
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
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground">ATS Score Analysis</h1>
            <p className="text-muted-foreground text-sm mt-0.5">Detailed compatibility analysis</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={handleRefresh}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all",
              "bg-secondary/50 text-muted-foreground hover:text-foreground hover:bg-secondary"
            )}
          >
            <RefreshCw className={cn("w-4 h-4", isRefreshing && "animate-spin")} />
            Re-analyze
          </button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-colors">
            <Download className="w-4 h-4" />
            Export Report
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Score Section */}
        <div className="lg:col-span-2 space-y-6">
          {/* Score Card */}
          <div className="glass-card rounded-xl p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-8">
              {/* Score Ring */}
              <div className="relative w-36 h-36 sm:w-44 sm:h-44 flex-shrink-0">
                <svg className="w-full h-full -rotate-90">
                  <circle
                    cx="50%"
                    cy="50%"
                    r="45%"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="none"
                    className="text-secondary"
                  />
                  <circle
                    cx="50%"
                    cy="50%"
                    r="45%"
                    stroke="url(#scoreGradient)"
                    strokeWidth="8"
                    fill="none"
                    strokeLinecap="round"
                    strokeDasharray={`${overallScore * 2.83} 283`}
                    className="transition-all duration-1000"
                  />
                  <defs>
                    <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="oklch(0.65 0.28 280)" />
                      <stop offset="100%" stopColor="oklch(0.55 0.25 180)" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-4xl sm:text-5xl font-bold text-foreground">{overallScore}</span>
                  <span className="text-sm text-muted-foreground">out of 100</span>
                </div>
              </div>

              <div className="flex-1 text-center sm:text-left">
                <div className="flex items-center justify-center sm:justify-start gap-2 mb-2">
                  <span className="text-xl font-semibold text-foreground">Great Score!</span>
                  <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-green-500/10 text-green-400">
                    Top 25%
                  </span>
                </div>
                <p className="text-muted-foreground text-sm mb-4">
                  Your resume is highly compatible with most ATS systems. A few optimizations could push you into the top 10%.
                </p>
                <div className="flex items-center justify-center sm:justify-start gap-3">
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/20">
                    <TrendingUp className="w-3.5 h-3.5 text-green-500" />
                    <span className="text-xs font-medium text-green-500">+5% this week</span>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20">
                    <FileText className="w-3.5 h-3.5 text-primary" />
                    <span className="text-xs font-medium text-primary">resume_v2.pdf</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Detailed Breakdown */}
          <div className="glass-card rounded-xl p-5 sm:p-6">
            <h2 className="text-lg font-semibold text-foreground mb-5">Detailed Breakdown</h2>
            <div className="space-y-4">
              {scoreBreakdown.map((item) => (
                <div 
                  key={item.label}
                  className="group p-4 rounded-xl bg-secondary/30 hover:bg-secondary/50 border border-transparent hover:border-primary/20 transition-all cursor-pointer"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        "w-8 h-8 rounded-lg flex items-center justify-center",
                        item.status === "excellent" ? "bg-green-500/10" : "bg-primary/10"
                      )}>
                        {item.status === "excellent" ? (
                          <CheckCircle2 className="w-4 h-4 text-green-400" />
                        ) : (
                          <Target className="w-4 h-4 text-primary" />
                        )}
                      </div>
                      <span className="font-medium text-foreground">{item.label}</span>
                    </div>
                    <span className={cn(
                      "text-lg font-bold",
                      item.status === "excellent" ? "text-green-400" : "text-primary"
                    )}>
                      {item.score}%
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground ml-11">{item.description}</p>
                  <div className="mt-3 ml-11 h-2 bg-secondary rounded-full overflow-hidden">
                    <div
                      className={cn(
                        "h-full rounded-full transition-all duration-500",
                        item.status === "excellent"
                          ? "bg-gradient-to-r from-green-500 to-emerald-400"
                          : "bg-gradient-to-r from-primary to-accent"
                      )}
                      style={{ width: `${item.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Role Comparison */}
          <div className="glass-card rounded-xl p-5 sm:p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-semibold text-foreground">Role Compatibility</h2>
              <span className="text-xs text-muted-foreground">Based on current job market</span>
            </div>
            <div className="space-y-3">
              {comparisons.map((role) => (
                <div 
                  key={role.role}
                  className="flex items-center justify-between p-4 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-colors cursor-pointer group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Target className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground group-hover:text-primary transition-colors">{role.role}</p>
                      <p className="text-xs text-muted-foreground">{role.applications.toLocaleString()} active positions</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <p className={cn(
                        "text-lg font-bold",
                        role.match >= 85 ? "text-green-400" : role.match >= 70 ? "text-primary" : "text-amber-400"
                      )}>
                        {role.match}%
                      </p>
                      <p className="text-xs text-muted-foreground">match</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Suggestions */}
          <div className="glass-card rounded-xl p-5 sm:p-6">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-primary" />
              <h2 className="font-semibold text-foreground">AI Insights</h2>
            </div>
            <div className="space-y-3">
              {suggestions.map((suggestion, idx) => (
                <div
                  key={idx}
                  className={cn(
                    "flex items-start gap-3 p-3 rounded-xl text-sm transition-all cursor-pointer hover:scale-[1.02]",
                    suggestion.type === "success" && "bg-green-500/10 text-green-400 hover:bg-green-500/15",
                    suggestion.type === "warning" && "bg-amber-500/10 text-amber-400 hover:bg-amber-500/15",
                    suggestion.type === "info" && "bg-blue-500/10 text-blue-400 hover:bg-blue-500/15"
                  )}
                >
                  {suggestion.type === "success" && <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5" />}
                  {suggestion.type === "warning" && <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />}
                  {suggestion.type === "info" && <Info className="w-4 h-4 flex-shrink-0 mt-0.5" />}
                  <div className="flex-1">
                    <span>{suggestion.text}</span>
                    <span className={cn(
                      "ml-2 text-[10px] font-medium px-1.5 py-0.5 rounded",
                      suggestion.impact === "high" && "bg-current/10",
                      suggestion.impact === "medium" && "bg-current/10",
                      suggestion.impact === "low" && "bg-current/10"
                    )}>
                      {suggestion.impact.toUpperCase()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="glass-card rounded-xl p-5 sm:p-6 bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
            <Zap className="w-8 h-8 text-primary mb-3" />
            <h3 className="font-semibold text-foreground mb-2">Quick Optimization</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Let AI automatically optimize your resume for better ATS compatibility.
            </p>
            <button className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-primary text-primary-foreground font-medium text-sm hover:bg-primary/90 transition-colors">
              <Sparkles className="w-4 h-4" />
              Auto-Optimize Resume
            </button>
          </div>

          {/* Navigation */}
          <div className="glass-card rounded-xl p-5 sm:p-6">
            <h3 className="font-semibold text-foreground mb-3">Next Steps</h3>
            <div className="space-y-2">
              <Link 
                href="/dashboard/skills"
                className="flex items-center justify-between p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors group"
              >
                <span className="text-sm text-muted-foreground group-hover:text-foreground">Analyze Skill Gaps</span>
                <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
              </Link>
              <Link 
                href="/dashboard/interview"
                className="flex items-center justify-between p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors group"
              >
                <span className="text-sm text-muted-foreground group-hover:text-foreground">Practice Interview</span>
                <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
