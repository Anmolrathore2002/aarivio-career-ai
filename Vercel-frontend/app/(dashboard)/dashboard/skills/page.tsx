"use client"

import { useState } from "react"
import Link from "next/link"
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  ResponsiveContainer, 
  Cell, 
  Tooltip, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  Radar,
  Legend
} from "recharts"
import { 
  ArrowLeft, 
  TrendingUp, 
  Zap, 
  BookOpen, 
  ExternalLink,
  Filter,
  ChevronRight,
  Sparkles,
  Target,
  Clock
} from "lucide-react"
import { cn } from "@/lib/utils"

const skillData = [
  { skill: "React", current: 85, required: 90, gap: 5, category: "Frontend" },
  { skill: "TypeScript", current: 75, required: 85, gap: 10, category: "Languages" },
  { skill: "Node.js", current: 70, required: 80, gap: 10, category: "Backend" },
  { skill: "Python", current: 60, required: 75, gap: 15, category: "Languages" },
  { skill: "AWS", current: 55, required: 70, gap: 15, category: "Cloud" },
  { skill: "Docker", current: 50, required: 65, gap: 15, category: "DevOps" },
  { skill: "GraphQL", current: 65, required: 75, gap: 10, category: "API" },
  { skill: "PostgreSQL", current: 72, required: 80, gap: 8, category: "Database" },
]

const radarData = [
  { subject: "Frontend", A: 85, fullMark: 100 },
  { subject: "Backend", A: 70, fullMark: 100 },
  { subject: "DevOps", A: 52, fullMark: 100 },
  { subject: "Database", A: 72, fullMark: 100 },
  { subject: "Cloud", A: 55, fullMark: 100 },
  { subject: "Testing", A: 78, fullMark: 100 },
]

const recommendations = [
  { 
    skill: "TypeScript", 
    action: "Complete advanced patterns course", 
    priority: "high",
    duration: "2 weeks",
    resource: "TypeScript Deep Dive"
  },
  { 
    skill: "AWS", 
    action: "Get AWS Solutions Architect cert", 
    priority: "high",
    duration: "6 weeks",
    resource: "AWS Certification Path"
  },
  { 
    skill: "Docker", 
    action: "Build 3 containerized projects", 
    priority: "medium",
    duration: "3 weeks",
    resource: "Docker Mastery Course"
  },
  { 
    skill: "GraphQL", 
    action: "Learn advanced GraphQL patterns", 
    priority: "medium",
    duration: "2 weeks",
    resource: "Apollo GraphQL"
  },
]

const categories = ["All", "Frontend", "Backend", "Languages", "Cloud", "DevOps", "Database", "API"]

export default function SkillsPage() {
  const [view, setView] = useState<"bar" | "radar">("bar")
  const [selectedCategory, setSelectedCategory] = useState("All")

  const filteredSkills = selectedCategory === "All" 
    ? skillData 
    : skillData.filter(s => s.category === selectedCategory)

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
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Skill Gap Analysis</h1>
            <p className="text-muted-foreground text-sm mt-0.5">Compare your skills with market requirements</p>
          </div>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20">
          <TrendingUp className="w-3.5 h-3.5 text-primary" />
          <span className="text-xs font-medium text-primary">68% overall match</span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Category Filter */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 scrollbar-none">
          <Filter className="w-4 h-4 text-muted-foreground flex-shrink-0" />
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={cn(
                "px-3 py-1.5 rounded-lg text-sm font-medium transition-all whitespace-nowrap",
                selectedCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary/50 text-muted-foreground hover:text-foreground hover:bg-secondary"
              )}
            >
              {category}
            </button>
          ))}
        </div>

        {/* View Toggle */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setView("bar")}
            className={cn(
              "px-4 py-2 rounded-lg text-sm font-medium transition-all",
              view === "bar"
                ? "bg-primary text-primary-foreground"
                : "bg-secondary/50 text-muted-foreground hover:text-foreground hover:bg-secondary"
            )}
          >
            Bar Chart
          </button>
          <button
            onClick={() => setView("radar")}
            className={cn(
              "px-4 py-2 rounded-lg text-sm font-medium transition-all",
              view === "radar"
                ? "bg-primary text-primary-foreground"
                : "bg-secondary/50 text-muted-foreground hover:text-foreground hover:bg-secondary"
            )}
          >
            Radar
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart Section */}
        <div className="lg:col-span-2 glass-card rounded-xl p-5 sm:p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-foreground">
              {view === "bar" ? "Skills Comparison" : "Skills Overview"}
            </h2>
            <div className="flex items-center gap-4 text-xs">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-sm bg-gradient-to-r from-primary to-accent" />
                <span className="text-muted-foreground">Your Level</span>
              </div>
              {view === "bar" && (
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-sm bg-white/15" />
                  <span className="text-muted-foreground">Required</span>
                </div>
              )}
            </div>
          </div>

          <div className="h-72 sm:h-80 lg:h-96">
            {view === "bar" ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={filteredSkills} layout="vertical" barGap={8}>
                  <XAxis 
                    type="number" 
                    domain={[0, 100]} 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#666', fontSize: 12 }} 
                  />
                  <YAxis 
                    type="category" 
                    dataKey="skill" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#999', fontSize: 12 }} 
                    width={80} 
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(20, 20, 35, 0.95)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '12px',
                      boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
                      padding: '12px',
                    }}
                    itemStyle={{ color: '#fff' }}
                    labelStyle={{ color: '#999', marginBottom: 4, fontWeight: 600 }}
                    cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                  />
                  <Legend />
                  <Bar dataKey="current" radius={[0, 6, 6, 0]} name="Your Level" barSize={16}>
                    {filteredSkills.map((_, index) => (
                      <Cell key={`cell-${index}`} fill="url(#barGradient)" />
                    ))}
                  </Bar>
                  <Bar dataKey="required" radius={[0, 6, 6, 0]} name="Required" fill="rgba(255,255,255,0.15)" barSize={16} />
                  <defs>
                    <linearGradient id="barGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="oklch(0.65 0.28 280)" />
                      <stop offset="100%" stopColor="oklch(0.55 0.25 180)" />
                    </linearGradient>
                  </defs>
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData}>
                  <PolarGrid stroke="rgba(255,255,255,0.1)" />
                  <PolarAngleAxis 
                    dataKey="subject" 
                    tick={{ fill: '#999', fontSize: 12 }} 
                  />
                  <Radar 
                    name="Skills" 
                    dataKey="A" 
                    stroke="oklch(0.65 0.28 280)" 
                    fill="oklch(0.65 0.28 280)" 
                    fillOpacity={0.3} 
                    strokeWidth={2}
                  />
                </RadarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Skill Details */}
        <div className="space-y-6">
          {/* Skills List */}
          <div className="glass-card rounded-xl p-5 sm:p-6">
            <h2 className="font-semibold text-foreground mb-4">Skill Details</h2>
            <div className="space-y-3 max-h-64 overflow-y-auto pr-2">
              {filteredSkills.map((skill) => (
                <div 
                  key={skill.skill}
                  className="p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors cursor-pointer group"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-foreground text-sm group-hover:text-primary transition-colors">
                      {skill.skill}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className={cn(
                        "text-xs font-medium px-2 py-0.5 rounded-full",
                        skill.gap <= 5 ? "bg-green-500/10 text-green-400" :
                        skill.gap <= 10 ? "bg-amber-500/10 text-amber-400" :
                        "bg-red-500/10 text-red-400"
                      )}>
                        -{skill.gap}%
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span>{skill.current}%</span>
                    <div className="flex-1 h-1.5 bg-secondary rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                        style={{ width: `${skill.current}%` }}
                      />
                    </div>
                    <span>{skill.required}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Match Score */}
          <div className="glass-card rounded-xl p-5 sm:p-6 bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                <Target className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">68%</p>
                <p className="text-sm text-muted-foreground">Market Match</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              Close the top 3 skill gaps to reach <span className="text-primary font-medium">85% match</span> and unlock more opportunities.
            </p>
          </div>
        </div>
      </div>

      {/* Recommendations */}
      <div className="glass-card rounded-xl p-5 sm:p-6">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-semibold text-foreground">AI Learning Recommendations</h2>
          </div>
          <Link 
            href="/dashboard/mentor"
            className="text-sm text-primary hover:underline flex items-center gap-1"
          >
            Ask AI Mentor
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {recommendations.map((rec, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-secondary/30 border border-border/30 hover:border-primary/30 hover:bg-secondary/50 transition-all cursor-pointer group"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-primary" />
                  <span className="font-medium text-foreground text-sm">{rec.skill}</span>
                </div>
                <span className={cn(
                  "text-[10px] font-medium px-2 py-0.5 rounded-full",
                  rec.priority === "high"
                    ? "bg-red-500/20 text-red-400"
                    : "bg-amber-500/20 text-amber-400"
                )}>
                  {rec.priority.toUpperCase()}
                </span>
              </div>
              <p className="text-sm text-muted-foreground mb-3">{rec.action}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="w-3 h-3" />
                  {rec.duration}
                </div>
                <button className="flex items-center gap-1 text-xs text-primary hover:underline group-hover:translate-x-0.5 transition-transform">
                  <span>{rec.resource}</span>
                  <ExternalLink className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
