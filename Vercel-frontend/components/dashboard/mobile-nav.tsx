"use client"

import {
  LayoutDashboard,
  FileText,
  Target,
  MessageSquare,
  Briefcase,
} from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  { icon: LayoutDashboard, label: "Home", active: true },
  { icon: FileText, label: "Resume" },
  { icon: Target, label: "Interview" },
  { icon: Briefcase, label: "Jobs", badge: true },
  { icon: MessageSquare, label: "Mentor" },
]

export function MobileNav() {
  return (
    <nav className="glass fixed bottom-0 left-0 right-0 z-50 lg:hidden">
      <div className="flex items-center justify-around px-2 py-2">
        {navItems.map((item) => (
          <button
            key={item.label}
            className={cn(
              "relative flex flex-col items-center gap-1 rounded-lg px-3 py-2 transition-all",
              item.active
                ? "text-primary"
                : "text-muted-foreground"
            )}
          >
            <div className="relative">
              <item.icon className="h-5 w-5" />
              {item.badge && (
                <span className="absolute -right-1 -top-1 flex h-2 w-2 rounded-full bg-primary" />
              )}
            </div>
            <span className="text-[10px] font-medium">{item.label}</span>
            {item.active && (
              <span className="absolute -bottom-2 left-1/2 h-1 w-8 -translate-x-1/2 rounded-full bg-primary" />
            )}
          </button>
        ))}
      </div>
    </nav>
  )
}
