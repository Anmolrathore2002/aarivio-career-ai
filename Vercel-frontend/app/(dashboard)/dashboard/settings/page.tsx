"use client"

import { useState } from "react"
import Link from "next/link"
import { 
  ArrowLeft,
  User,
  Bell,
  Lock,
  Palette,
  CreditCard,
  HelpCircle,
  ChevronRight,
  Camera,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  Check,
  X
} from "lucide-react"
import { cn } from "@/lib/utils"

const tabs = [
  { id: "profile", label: "Profile", icon: User },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: Lock },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "billing", label: "Billing", icon: CreditCard },
  { id: "help", label: "Help", icon: HelpCircle },
]

const notificationSettings = [
  { id: "email", label: "Email notifications", description: "Receive updates via email", enabled: true },
  { id: "push", label: "Push notifications", description: "Browser push notifications", enabled: true },
  { id: "resume", label: "Resume analysis complete", description: "Get notified when AI finishes analyzing", enabled: true },
  { id: "interview", label: "Interview reminders", description: "Reminders for scheduled practice", enabled: false },
  { id: "tips", label: "Weekly career tips", description: "AI-powered career advice", enabled: true },
  { id: "marketing", label: "Marketing emails", description: "Product updates and offers", enabled: false },
]

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile")
  const [notifications, setNotifications] = useState(notificationSettings)

  const toggleNotification = (id: string) => {
    setNotifications(prev => prev.map(n => 
      n.id === id ? { ...n, enabled: !n.enabled } : n
    ))
  }

  return (
    <div className="space-y-6 lg:space-y-8">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link 
          href="/dashboard"
          className="w-10 h-10 rounded-lg bg-secondary/50 flex items-center justify-center hover:bg-secondary transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-muted-foreground" />
        </Link>
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Settings</h1>
          <p className="text-muted-foreground text-sm mt-0.5">Manage your account preferences</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar Tabs */}
        <div className="lg:col-span-1">
          <div className="glass-card rounded-xl p-2 sm:p-3">
            <nav className="space-y-1">
              {tabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left group",
                      activeTab === tab.id
                        ? "bg-primary/15 text-primary"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                    )}
                  >
                    <Icon className={cn(
                      "w-5 h-5 flex-shrink-0 transition-transform group-hover:scale-110",
                      activeTab === tab.id && "text-primary"
                    )} />
                    <span className="text-sm font-medium">{tab.label}</span>
                    {activeTab === tab.id && (
                      <ChevronRight className="w-4 h-4 ml-auto" />
                    )}
                  </button>
                )
              })}
            </nav>
          </div>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          {/* Profile Tab */}
          {activeTab === "profile" && (
            <div className="space-y-6">
              {/* Avatar Section */}
              <div className="glass-card rounded-xl p-5 sm:p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4">Profile Photo</h2>
                <div className="flex flex-col sm:flex-row items-center gap-4">
                  <div className="relative group">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-primary-foreground text-2xl font-bold">
                      JD
                    </div>
                    <button className="absolute inset-0 rounded-full bg-background/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Camera className="w-6 h-6 text-foreground" />
                    </button>
                  </div>
                  <div className="text-center sm:text-left">
                    <p className="text-sm text-muted-foreground mb-2">
                      Upload a photo to personalize your profile
                    </p>
                    <div className="flex gap-2">
                      <button className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors">
                        Upload
                      </button>
                      <button className="px-4 py-2 rounded-lg bg-secondary text-muted-foreground text-sm font-medium hover:text-foreground hover:bg-secondary/80 transition-colors">
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Personal Info */}
              <div className="glass-card rounded-xl p-5 sm:p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4">Personal Information</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-muted-foreground mb-1.5 block">First Name</label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <input
                        type="text"
                        defaultValue="John"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-secondary/30 border border-border/30 text-sm text-foreground focus:outline-none focus:border-primary/50 transition-colors"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm text-muted-foreground mb-1.5 block">Last Name</label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <input
                        type="text"
                        defaultValue="Doe"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-secondary/30 border border-border/30 text-sm text-foreground focus:outline-none focus:border-primary/50 transition-colors"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm text-muted-foreground mb-1.5 block">Email</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <input
                        type="email"
                        defaultValue="john@example.com"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-secondary/30 border border-border/30 text-sm text-foreground focus:outline-none focus:border-primary/50 transition-colors"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm text-muted-foreground mb-1.5 block">Phone</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <input
                        type="tel"
                        defaultValue="+1 (555) 123-4567"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-secondary/30 border border-border/30 text-sm text-foreground focus:outline-none focus:border-primary/50 transition-colors"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm text-muted-foreground mb-1.5 block">Location</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <input
                        type="text"
                        defaultValue="San Francisco, CA"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-secondary/30 border border-border/30 text-sm text-foreground focus:outline-none focus:border-primary/50 transition-colors"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm text-muted-foreground mb-1.5 block">Job Title</label>
                    <div className="relative">
                      <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <input
                        type="text"
                        defaultValue="Senior Software Engineer"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-secondary/30 border border-border/30 text-sm text-foreground focus:outline-none focus:border-primary/50 transition-colors"
                      />
                    </div>
                  </div>
                </div>
                <div className="mt-6 flex justify-end gap-2">
                  <button className="px-4 py-2 rounded-lg bg-secondary text-muted-foreground text-sm font-medium hover:text-foreground transition-colors">
                    Cancel
                  </button>
                  <button className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors">
                    Save Changes
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Notifications Tab */}
          {activeTab === "notifications" && (
            <div className="glass-card rounded-xl p-5 sm:p-6">
              <h2 className="text-lg font-semibold text-foreground mb-4">Notification Preferences</h2>
              <div className="space-y-4">
                {notifications.map((setting) => (
                  <div 
                    key={setting.id}
                    className="flex items-center justify-between p-4 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-colors"
                  >
                    <div>
                      <p className="text-sm font-medium text-foreground">{setting.label}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{setting.description}</p>
                    </div>
                    <button
                      onClick={() => toggleNotification(setting.id)}
                      className={cn(
                        "w-12 h-6 rounded-full transition-colors relative",
                        setting.enabled ? "bg-primary" : "bg-secondary"
                      )}
                    >
                      <span className={cn(
                        "absolute top-1 w-4 h-4 rounded-full bg-white transition-transform",
                        setting.enabled ? "left-7" : "left-1"
                      )} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Security Tab */}
          {activeTab === "security" && (
            <div className="space-y-6">
              <div className="glass-card rounded-xl p-5 sm:p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4">Change Password</h2>
                <div className="space-y-4 max-w-md">
                  <div>
                    <label className="text-sm text-muted-foreground mb-1.5 block">Current Password</label>
                    <input
                      type="password"
                      className="w-full px-4 py-2.5 rounded-xl bg-secondary/30 border border-border/30 text-sm text-foreground focus:outline-none focus:border-primary/50 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-muted-foreground mb-1.5 block">New Password</label>
                    <input
                      type="password"
                      className="w-full px-4 py-2.5 rounded-xl bg-secondary/30 border border-border/30 text-sm text-foreground focus:outline-none focus:border-primary/50 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-muted-foreground mb-1.5 block">Confirm New Password</label>
                    <input
                      type="password"
                      className="w-full px-4 py-2.5 rounded-xl bg-secondary/30 border border-border/30 text-sm text-foreground focus:outline-none focus:border-primary/50 transition-colors"
                    />
                  </div>
                  <button className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors">
                    Update Password
                  </button>
                </div>
              </div>

              <div className="glass-card rounded-xl p-5 sm:p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4">Two-Factor Authentication</h2>
                <p className="text-sm text-muted-foreground mb-4">
                  Add an extra layer of security to your account by enabling two-factor authentication.
                </p>
                <button className="px-4 py-2 rounded-lg bg-secondary text-foreground text-sm font-medium hover:bg-secondary/80 transition-colors">
                  Enable 2FA
                </button>
              </div>
            </div>
          )}

          {/* Appearance Tab */}
          {activeTab === "appearance" && (
            <div className="glass-card rounded-xl p-5 sm:p-6">
              <h2 className="text-lg font-semibold text-foreground mb-4">Theme</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <button className="p-4 rounded-xl bg-primary/10 border-2 border-primary flex flex-col items-center gap-2 transition-all hover:scale-105">
                  <div className="w-full h-20 rounded-lg bg-zinc-900 border border-zinc-700" />
                  <span className="text-sm font-medium text-foreground">Dark</span>
                  <Check className="w-4 h-4 text-primary" />
                </button>
                <button className="p-4 rounded-xl bg-secondary/50 border-2 border-transparent flex flex-col items-center gap-2 transition-all hover:scale-105 hover:border-border">
                  <div className="w-full h-20 rounded-lg bg-white border border-gray-200" />
                  <span className="text-sm font-medium text-foreground">Light</span>
                </button>
                <button className="p-4 rounded-xl bg-secondary/50 border-2 border-transparent flex flex-col items-center gap-2 transition-all hover:scale-105 hover:border-border">
                  <div className="w-full h-20 rounded-lg bg-gradient-to-b from-white to-zinc-900 border border-gray-300" />
                  <span className="text-sm font-medium text-foreground">System</span>
                </button>
              </div>
            </div>
          )}

          {/* Billing Tab */}
          {activeTab === "billing" && (
            <div className="space-y-6">
              <div className="glass-card rounded-xl p-5 sm:p-6 bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-xs text-primary font-medium mb-1">CURRENT PLAN</p>
                    <h2 className="text-2xl font-bold text-foreground">Pro Plan</h2>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-medium">
                    Active
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  Unlimited AI interviews, resume analyses, and mentor sessions.
                </p>
                <div className="flex gap-2">
                  <button className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors">
                    Manage Subscription
                  </button>
                  <button className="px-4 py-2 rounded-lg bg-secondary text-muted-foreground text-sm font-medium hover:text-foreground transition-colors">
                    View Invoices
                  </button>
                </div>
              </div>

              <div className="glass-card rounded-xl p-5 sm:p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4">Payment Method</h2>
                <div className="flex items-center justify-between p-4 rounded-xl bg-secondary/30">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-8 rounded bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-xs font-bold">
                      VISA
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">**** **** **** 4242</p>
                      <p className="text-xs text-muted-foreground">Expires 12/25</p>
                    </div>
                  </div>
                  <button className="text-sm text-primary hover:underline">Edit</button>
                </div>
              </div>
            </div>
          )}

          {/* Help Tab */}
          {activeTab === "help" && (
            <div className="glass-card rounded-xl p-5 sm:p-6">
              <h2 className="text-lg font-semibold text-foreground mb-4">Help & Support</h2>
              <div className="space-y-4">
                <a href="#" className="flex items-center justify-between p-4 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-colors group">
                  <span className="text-sm font-medium text-foreground">Documentation</span>
                  <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground group-hover:translate-x-1 transition-all" />
                </a>
                <a href="#" className="flex items-center justify-between p-4 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-colors group">
                  <span className="text-sm font-medium text-foreground">FAQs</span>
                  <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground group-hover:translate-x-1 transition-all" />
                </a>
                <a href="#" className="flex items-center justify-between p-4 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-colors group">
                  <span className="text-sm font-medium text-foreground">Contact Support</span>
                  <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground group-hover:translate-x-1 transition-all" />
                </a>
                <a href="#" className="flex items-center justify-between p-4 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-colors group">
                  <span className="text-sm font-medium text-foreground">Feature Requests</span>
                  <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground group-hover:translate-x-1 transition-all" />
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
