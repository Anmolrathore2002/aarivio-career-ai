"use client"

import { useState } from "react"
import {
  LayoutDashboard,
  FileText,
  Target,
  MessageSquare,
  BookOpen,
  Settings,
  ChevronLeft,
  Briefcase,
  Award,
  TrendingUp,
} from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", active: true },
  { icon: FileText, label: "My Resume", badge: "New" },
  { icon: Target, label: "Interview Prep" },
  { icon: Briefcase, label: "Job Matches", badge: "12" },
  { icon: TrendingUp, label: "Skill Progress" },
  { icon: Award, label: "Achievements" },
  { icon: BookOpen, label: "Resources" },
  { icon: MessageSquare, label: "AI Mentor" },
]

export function SidebarNav() {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <aside
      className={cn(
        "glass hidden lg:flex flex-col transition-all duration-300",
        collapsed ? "w-20" : "w-64"
      )}
    >
      <div className="flex-1 py-6">
        <nav className="space-y-1 px-3">
          {navItems.map((item) => (
            <button
              key={item.label}
              className={cn(
                "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all",
                item.active
                  ? "bg-primary/20 text-primary"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              )}
            >
              <item.icon className={cn("h-5 w-5 flex-shrink-0", item.active && "text-primary")} />
              {!collapsed && (
                <>
                  <span className="flex-1 text-left">{item.label}</span>
                  {item.badge && (
                    <span className={cn(
                      "rounded-full px-2 py-0.5 text-[10px] font-semibold",
                      item.active
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-muted-foreground"
                    )}>
                      {item.badge}
                    </span>
                  )}
                </>
              )}
            </button>
          ))}
        </nav>
      </div>

      <div className="border-t border-border/50 p-3">
        <button
          className={cn(
            "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-all hover:bg-secondary hover:text-foreground"
          )}
        >
          <Settings className="h-5 w-5" />
          {!collapsed && <span>Settings</span>}
        </button>
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="mt-2 flex w-full items-center justify-center rounded-lg py-2 text-muted-foreground transition-all hover:bg-secondary hover:text-foreground"
        >
          <ChevronLeft
            className={cn(
              "h-5 w-5 transition-transform",
              collapsed && "rotate-180"
            )}
          />
        </button>
      </div>
    </aside>
  )
}
