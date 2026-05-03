"use client"

import Link from "next/link"
import {
  FileText,
  Target,
  BarChart3,
  MessageSquare,
  Sparkles,
  Users,
  ArrowRight,
  TrendingUp,
  Clock,
  CheckCircle2,
} from "lucide-react"
import { cn } from "@/lib/utils"

const stats = [
  { label: "ATS Score", value: "85%", trend: "+5%", trendUp: true, icon: Target },
  { label: "Interview Score", value: "82", trend: "+12", trendUp: true, icon: Sparkles },
  { label: "Skills Matched", value: "24/30", trend: "+3", trendUp: true, icon: BarChart3 },
  { label: "Applications", value: "18", trend: "this week", trendUp: null, icon: FileText },
]

const quickActions = [
  {
    title: "Resume Analysis",
    description: "Upload and optimize your resume with AI",
    icon: FileText,
    href: "/dashboard/resume",
    color: "from-blue-500/20 to-cyan-500/20",
    iconColor: "text-blue-400",
  },
  {
    title: "ATS Score Check",
    description: "Check compatibility with ATS systems",
    icon: Target,
    href: "/dashboard/ats-score",
    color: "from-green-500/20 to-emerald-500/20",
    iconColor: "text-green-400",
  },
  {
    title: "Skill Gap Analysis",
    description: "Identify and bridge your skill gaps",
    icon: BarChart3,
    href: "/dashboard/skills",
    color: "from-purple-500/20 to-pink-500/20",
    iconColor: "text-purple-400",
  },
  {
    title: "AI Interview Prep",
    description: "Practice with AI-powered mock interviews",
    icon: MessageSquare,
    href: "/dashboard/interview",
    color: "from-amber-500/20 to-orange-500/20",
    iconColor: "text-amber-400",
  },
  {
    title: "Performance Feedback",
    description: "Get detailed AI feedback on your answers",
    icon: Sparkles,
    href: "/dashboard/feedback",
    color: "from-primary/20 to-accent/20",
    iconColor: "text-primary",
  },
  {
    title: "Career Mentor",
    description: "Chat with your AI career advisor",
    icon: Users,
    href: "/dashboard/mentor",
    color: "from-teal-500/20 to-cyan-500/20",
    iconColor: "text-teal-400",
  },
]

const recentActivity = [
  { action: "Resume analyzed", time: "2 hours ago", status: "completed" },
  { action: "Interview practice completed", time: "5 hours ago", status: "completed" },
  { action: "New skill recommendation", time: "1 day ago", status: "pending" },
  { action: "ATS score improved", time: "2 days ago", status: "completed" },
]

export default function DashboardHomePage() {
  return (
    <div className="space-y-6 lg:space-y-8">
      {/* Welcome Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Welcome back, <span className="text-primary">John</span>
          </h1>
          <p className="mt-1 text-muted-foreground text-sm sm:text-base">
            {"Here's an overview of your career progress and AI insights."}
          </p>
        </div>
        <Link
          href="/dashboard/resume"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-primary-foreground font-medium text-sm hover:bg-primary/90 transition-all hover:scale-105 hover:shadow-lg hover:shadow-primary/25 active:scale-100"
        >
          <FileText className="w-4 h-4" />
          Upload Resume
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div
              key={stat.label}
              className="glass-card rounded-xl p-4 sm:p-5 group hover:border-primary/30 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-primary/10 cursor-pointer"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                {stat.trendUp !== null && (
                  <span
                    className={cn(
                      "text-xs font-medium px-2 py-1 rounded-full",
                      stat.trendUp ? "bg-green-500/10 text-green-400" : "bg-red-500/10 text-red-400"
                    )}
                  >
                    {stat.trendUp && <TrendingUp className="w-3 h-3 inline mr-1" />}
                    {stat.trend}
                  </span>
                )}
              </div>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
              <p className="mt-1 text-2xl sm:text-3xl font-bold text-foreground">{stat.value}</p>
            </div>
          )
        })}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {quickActions.map((action) => {
            const Icon = action.icon
            return (
              <Link
                key={action.title}
                href={action.href}
                className="glass-card rounded-xl p-4 sm:p-5 group hover:border-primary/30 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-primary/10"
              >
                <div
                  className={cn(
                    "w-12 h-12 rounded-xl bg-gradient-to-br flex items-center justify-center mb-4 group-hover:scale-110 transition-transform",
                    action.color
                  )}
                >
                  <Icon className={cn("w-6 h-6", action.iconColor)} />
                </div>
                <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                  {action.title}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{action.description}</p>
                <div className="mt-4 flex items-center text-sm text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>Get started</span>
                  <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            )
          })}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="glass-card rounded-xl p-4 sm:p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">Recent Activity</h2>
        <div className="space-y-3">
          {recentActivity.map((activity, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors cursor-pointer group"
            >
              <div className="flex items-center gap-3">
                <div
                  className={cn(
                    "w-8 h-8 rounded-lg flex items-center justify-center",
                    activity.status === "completed" ? "bg-green-500/10" : "bg-amber-500/10"
                  )}
                >
                  {activity.status === "completed" ? (
                    <CheckCircle2 className="w-4 h-4 text-green-400" />
                  ) : (
                    <Clock className="w-4 h-4 text-amber-400" />
                  )}
                </div>
                <span className="text-sm text-foreground group-hover:text-primary transition-colors">
                  {activity.action}
                </span>
              </div>
              <span className="text-xs text-muted-foreground">{activity.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
