"use client"

import { Bell, Search, Sparkles, Command, Moon, Sun, Settings, LogOut, User } from "lucide-react"
import { useState } from "react"
import Link from "next/link"
import { cn } from "@/lib/utils"

export function DashboardHeader() {
  const [searchFocused, setSearchFocused] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)
  const [showProfile, setShowProfile] = useState(false)

  const notifications = [
    { id: 1, title: "Resume analyzed", message: "Your resume scored 85%", time: "2m ago", unread: true },
    { id: 2, title: "New skill recommendation", message: "Learn TypeScript advanced patterns", time: "1h ago", unread: true },
    { id: 3, title: "Interview reminder", message: "Practice session tomorrow at 10 AM", time: "3h ago", unread: false },
  ]

  return (
    <header className="sticky top-0 z-20 h-16 px-4 lg:px-6 xl:px-8 flex items-center justify-between border-b border-border/50 glass">
      <div className="flex items-center gap-4">
        <h1 className="hidden sm:block text-xl lg:text-2xl font-semibold text-foreground">
          CareerAI
        </h1>
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20">
          <Sparkles className="w-3.5 h-3.5 text-primary" />
          <span className="text-xs font-medium text-primary">AI Powered</span>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        {/* Search */}
        <div className={cn(
          "flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl transition-all duration-200",
          searchFocused 
            ? "bg-secondary border border-primary/50 w-48 sm:w-64 lg:w-80" 
            : "bg-secondary/50 border border-border/50 hover:border-primary/30 w-36 sm:w-48 lg:w-64"
        )}>
          <Search className="w-4 h-4 text-muted-foreground flex-shrink-0" />
          <input
            type="text"
            placeholder="Search..."
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            className="bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none w-full"
          />
          <kbd className="hidden lg:inline-flex h-5 select-none items-center gap-1 rounded border border-border/50 bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground">
            <Command className="w-3 h-3" />K
          </kbd>
        </div>

        {/* Theme Toggle */}
        <button className="hidden sm:flex w-10 h-10 rounded-xl items-center justify-center hover:bg-secondary transition-colors group">
          <Sun className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors hidden dark:block" />
          <Moon className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors dark:hidden" />
        </button>

        {/* Notifications */}
        <div className="relative">
          <button 
            onClick={() => {
              setShowNotifications(!showNotifications)
              setShowProfile(false)
            }}
            className="relative w-10 h-10 rounded-xl flex items-center justify-center hover:bg-secondary transition-colors group"
          >
            <Bell className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors" />
            <span className="absolute top-2 right-2 w-2.5 h-2.5 rounded-full bg-primary animate-pulse" />
          </button>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 top-12 w-80 glass-card rounded-xl border border-border/50 shadow-xl overflow-hidden">
              <div className="p-4 border-b border-border/50">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-foreground">Notifications</h3>
                  <span className="text-xs text-primary font-medium">2 new</span>
                </div>
              </div>
              <div className="max-h-80 overflow-y-auto">
                {notifications.map((notification) => (
                  <div 
                    key={notification.id}
                    className={cn(
                      "p-4 border-b border-border/30 hover:bg-secondary/50 transition-colors cursor-pointer",
                      notification.unread && "bg-primary/5"
                    )}
                  >
                    <div className="flex items-start gap-3">
                      <div className={cn(
                        "w-2 h-2 rounded-full mt-2 flex-shrink-0",
                        notification.unread ? "bg-primary" : "bg-muted"
                      )} />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground">{notification.title}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{notification.message}</p>
                        <p className="text-[10px] text-muted-foreground mt-1">{notification.time}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-3 border-t border-border/50">
                <button className="w-full text-center text-sm text-primary hover:underline">
                  View all notifications
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Profile */}
        <div className="relative">
          <button 
            onClick={() => {
              setShowProfile(!showProfile)
              setShowNotifications(false)
            }}
            className="w-10 h-10 rounded-xl overflow-hidden bg-gradient-to-br from-primary to-accent flex items-center justify-center text-primary-foreground text-sm font-semibold hover:scale-105 transition-transform"
          >
            JD
          </button>

          {/* Profile Dropdown */}
          {showProfile && (
            <div className="absolute right-0 top-12 w-56 glass-card rounded-xl border border-border/50 shadow-xl overflow-hidden">
              <div className="p-4 border-b border-border/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-primary-foreground text-sm font-semibold">
                    JD
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">John Doe</p>
                    <p className="text-xs text-muted-foreground">john@example.com</p>
                  </div>
                </div>
              </div>
              <div className="p-2">
                <Link 
                  href="/dashboard/settings"
                  className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground"
                  onClick={() => setShowProfile(false)}
                >
                  <User className="w-4 h-4" />
                  <span className="text-sm">Profile</span>
                </Link>
                <Link 
                  href="/dashboard/settings"
                  className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground"
                  onClick={() => setShowProfile(false)}
                >
                  <Settings className="w-4 h-4" />
                  <span className="text-sm">Settings</span>
                </Link>
                <Link
                  href="/login"
                  className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-destructive/10 transition-colors text-muted-foreground hover:text-destructive"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="text-sm">Sign out</span>
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Click outside to close dropdowns */}
      {(showNotifications || showProfile) && (
        <div 
          className="fixed inset-0 z-[-1]" 
          onClick={() => {
            setShowNotifications(false)
            setShowProfile(false)
          }}
        />
      )}
    </header>
  )
}
