"use client"

import { 
  LayoutDashboard, 
  FileText, 
  Target, 
  MessageSquare, 
  BarChart3, 
  Users, 
  Settings,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Bell
} from "lucide-react"
import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

const menuItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
  { id: "resume", label: "Resume", icon: FileText, href: "/dashboard/resume" },
  { id: "ats-score", label: "ATS Score", icon: Target, href: "/dashboard/ats-score" },
  { id: "skills", label: "Skills", icon: BarChart3, href: "/dashboard/skills" },
  { id: "interview", label: "Interview", icon: MessageSquare, href: "/dashboard/interview" },
  { id: "feedback", label: "AI Feedback", icon: Sparkles, href: "/dashboard/feedback" },
  { id: "mentor", label: "Mentor Chat", icon: Users, href: "/dashboard/mentor" },
]

const bottomMenuItems = [
  { id: "settings", label: "Settings", icon: Settings, href: "/dashboard/settings" },
]

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()

  const isActive = (href: string) => {
    if (href === "/dashboard") return pathname === "/dashboard"
    return pathname.startsWith(href)
  }

  return (
    <>
      {/* Mobile overlay */}
      <div 
        className={cn(
          "fixed inset-0 bg-background/80 backdrop-blur-sm z-40 lg:hidden transition-opacity",
          mobileOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )} 
        onClick={() => setMobileOpen(false)} 
      />

      {/* Mobile toggle button */}
      <button
        onClick={() => setMobileOpen(true)}
        className={cn(
          "lg:hidden fixed top-4 left-4 z-30 w-10 h-10 rounded-xl glass flex items-center justify-center transition-all hover:scale-105",
          mobileOpen && "opacity-0 pointer-events-none"
        )}
      >
        <ChevronRight className="w-5 h-5 text-foreground" />
      </button>

      {/* Sidebar */}
      <aside className={cn(
        "fixed lg:sticky top-0 left-0 z-50 h-screen glass-card border-r border-border/50 transition-all duration-300 flex flex-col",
        collapsed ? "lg:w-20" : "lg:w-64",
        mobileOpen ? "w-64 translate-x-0" : "-translate-x-full lg:translate-x-0"
      )}>
        {/* Logo */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-border/50">
          <Link href="/dashboard" className={cn("flex items-center gap-3", collapsed && "lg:hidden")}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center glow-primary">
              <Sparkles className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-lg text-foreground">CareerAI</span>
          </Link>
          <Link 
            href="/dashboard" 
            className={cn(
              "w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center glow-primary",
              !collapsed && "lg:hidden"
            )}
          >
            <Sparkles className="w-5 h-5 text-primary-foreground" />
          </Link>
          <button 
            onClick={() => setCollapsed(!collapsed)}
            className="hidden lg:flex items-center justify-center w-8 h-8 rounded-lg hover:bg-secondary transition-colors"
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
          <button 
            onClick={() => setMobileOpen(false)}
            className="lg:hidden flex items-center justify-center w-8 h-8 rounded-lg hover:bg-secondary transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-4 px-3 overflow-y-auto">
          <ul className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon
              const active = isActive(item.href)

              return (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group relative",
                      active
                        ? "bg-primary/15 text-primary"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                    )}
                  >
                    <Icon className={cn(
                      "w-5 h-5 flex-shrink-0 transition-all",
                      active && "text-primary",
                      "group-hover:scale-110"
                    )} />
                    <span className={cn(
                      "text-sm font-medium truncate transition-all",
                      collapsed && "lg:opacity-0 lg:w-0 lg:overflow-hidden"
                    )}>
                      {item.label}
                    </span>
                    {active && (
                      <div className={cn(
                        "absolute right-2 w-1.5 h-1.5 rounded-full bg-primary",
                        collapsed && "lg:right-auto lg:left-1/2 lg:-translate-x-1/2 lg:bottom-1"
                      )} />
                    )}
                    
                    {/* Tooltip for collapsed state */}
                    {collapsed && (
                      <div className="hidden lg:block absolute left-full ml-2 px-2 py-1 rounded-lg bg-popover text-popover-foreground text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50 shadow-lg">
                        {item.label}
                      </div>
                    )}
                  </Link>
                </li>
              )
            })}
          </ul>

          {/* Divider */}
          <div className="my-4 h-px bg-border/50" />

          {/* Bottom Menu */}
          <ul className="space-y-1">
            {bottomMenuItems.map((item) => {
              const Icon = item.icon
              const active = isActive(item.href)

              return (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group relative",
                      active
                        ? "bg-primary/15 text-primary"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                    )}
                  >
                    <Icon className={cn(
                      "w-5 h-5 flex-shrink-0 transition-all",
                      "group-hover:scale-110"
                    )} />
                    <span className={cn(
                      "text-sm font-medium truncate transition-all",
                      collapsed && "lg:opacity-0 lg:w-0 lg:overflow-hidden"
                    )}>
                      {item.label}
                    </span>
                    
                    {collapsed && (
                      <div className="hidden lg:block absolute left-full ml-2 px-2 py-1 rounded-lg bg-popover text-popover-foreground text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50 shadow-lg">
                        {item.label}
                      </div>
                    )}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* User Profile */}
        <div className="p-3 border-t border-border/50">
          <div className={cn(
            "flex items-center gap-3 p-3 rounded-xl hover:bg-secondary/50 transition-all cursor-pointer group",
            collapsed && "lg:justify-center lg:p-2"
          )}>
            <div className="relative flex-shrink-0">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-primary-foreground text-sm font-semibold">
                JD
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-green-500 border-2 border-background" />
            </div>
            <div className={cn("flex-1 min-w-0", collapsed && "lg:hidden")}>
              <p className="text-sm font-medium text-foreground truncate">John Doe</p>
              <p className="text-xs text-muted-foreground truncate">john@example.com</p>
            </div>
            <button className={cn(
              "w-8 h-8 rounded-lg flex items-center justify-center hover:bg-destructive/10 transition-colors group/logout",
              collapsed && "lg:hidden"
            )}>
              <LogOut className="w-4 h-4 text-muted-foreground group-hover/logout:text-destructive transition-colors" />
            </button>
          </div>

          {/* Notification indicator for collapsed state */}
          {collapsed && (
            <div className="hidden lg:flex justify-center mt-2">
              <button className="relative w-10 h-10 rounded-xl flex items-center justify-center hover:bg-secondary transition-colors">
                <Bell className="w-5 h-5 text-muted-foreground" />
                <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-primary" />
              </button>
            </div>
          )}
        </div>
      </aside>
    </>
  )
}
