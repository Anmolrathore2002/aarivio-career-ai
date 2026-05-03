"use client"

import { BarChart3 } from "lucide-react"
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  ResponsiveContainer,
} from "recharts"

const skillData = [
  { skill: "React", current: 85, required: 90 },
  { skill: "TypeScript", current: 78, required: 85 },
  { skill: "Node.js", current: 70, required: 80 },
  { skill: "System Design", current: 55, required: 75 },
  { skill: "AWS", current: 45, required: 70 },
  { skill: "Leadership", current: 60, required: 65 },
]

const gapAnalysis = [
  { skill: "AWS", gap: 25, priority: "high" },
  { skill: "System Design", gap: 20, priority: "high" },
  { skill: "Node.js", gap: 10, priority: "medium" },
  { skill: "TypeScript", gap: 7, priority: "low" },
]

export function SkillGap() {
  return (
    <div className="glass-card rounded-xl p-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Skill Gap Analysis</h3>
          <p className="text-sm text-muted-foreground">
            Your skills vs. target role
          </p>
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
          <BarChart3 className="h-5 w-5 text-accent" />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Radar Chart */}
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="70%" data={skillData}>
              <PolarGrid
                stroke="oklch(0.3 0.02 260)"
                strokeDasharray="3 3"
              />
              <PolarAngleAxis
                dataKey="skill"
                tick={{ fill: "oklch(0.65 0 0)", fontSize: 11 }}
              />
              <Radar
                name="Required"
                dataKey="required"
                stroke="oklch(0.55 0.25 180)"
                fill="oklch(0.55 0.25 180)"
                fillOpacity={0.2}
                strokeWidth={2}
              />
              <Radar
                name="Current"
                dataKey="current"
                stroke="oklch(0.65 0.28 280)"
                fill="oklch(0.65 0.28 280)"
                fillOpacity={0.3}
                strokeWidth={2}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* Gap List */}
        <div className="space-y-3">
          <div className="flex items-center gap-4 text-xs text-muted-foreground mb-2">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-primary" />
              Your skills
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-accent" />
              Required
            </span>
          </div>
          
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
            Priority Improvements
          </p>
          
          {gapAnalysis.map((item) => (
            <div
              key={item.skill}
              className="flex items-center justify-between rounded-lg bg-secondary/30 p-3"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`h-2 w-2 rounded-full ${
                    item.priority === "high"
                      ? "bg-destructive"
                      : item.priority === "medium"
                      ? "bg-warning"
                      : "bg-accent"
                  }`}
                />
                <span className="text-sm font-medium">{item.skill}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground">Gap:</span>
                <span className={`text-sm font-semibold ${
                  item.priority === "high"
                    ? "text-destructive"
                    : item.priority === "medium"
                    ? "text-warning"
                    : "text-accent"
                }`}>
                  -{item.gap}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
