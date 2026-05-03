"use client"

import { useState } from "react"
import Link from "next/link"
import {
  Sparkles,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Github,
  Chrome,
  AlertCircle,
  Loader2,
} from "lucide-react"
import { cn } from "@/lib/utils"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [focusedField, setFocusedField] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    if (!email || !password) {
      setError("Please fill in all fields.")
      return
    }
    setLoading(true)
    // Simulate async login
    await new Promise((r) => setTimeout(r, 1500))
    setLoading(false)
    // Redirect to dashboard on success
    window.location.href = "/dashboard"
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <Link href="/" className="flex items-center gap-2.5 group mb-6">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center glow-primary group-hover:scale-110 transition-transform">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-foreground">CareerAI</span>
          </Link>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
            Welcome back
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Sign in to continue your career journey
          </p>
        </div>

        {/* Card */}
        <div className="glass-card rounded-2xl border border-border/60 p-6 sm:p-8 shadow-2xl">
          {/* Social Logins */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <button className="flex items-center justify-center gap-2.5 px-4 py-2.5 rounded-xl bg-secondary border border-border/60 text-foreground text-sm font-medium hover:bg-secondary/80 hover:border-primary/30 hover:scale-[1.02] transition-all active:scale-100 group">
              <Github className="w-4 h-4 group-hover:text-primary transition-colors" />
              GitHub
            </button>
            <button className="flex items-center justify-center gap-2.5 px-4 py-2.5 rounded-xl bg-secondary border border-border/60 text-foreground text-sm font-medium hover:bg-secondary/80 hover:border-primary/30 hover:scale-[1.02] transition-all active:scale-100 group">
              <Chrome className="w-4 h-4 group-hover:text-primary transition-colors" />
              Google
            </button>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-border/60" />
            <span className="text-xs text-muted-foreground font-medium">or continue with email</span>
            <div className="flex-1 h-px bg-border/60" />
          </div>

          {/* Error */}
          {error && (
            <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-sm mb-5">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div className="space-y-1.5">
              <label htmlFor="email" className="text-sm font-medium text-foreground">
                Email address
              </label>
              <div
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl border transition-all duration-200",
                  focusedField === "email"
                    ? "border-primary/60 bg-secondary shadow-sm shadow-primary/10"
                    : "border-border/60 bg-secondary/50 hover:border-border"
                )}
              >
                <Mail className={cn(
                  "w-4 h-4 flex-shrink-0 transition-colors",
                  focusedField === "email" ? "text-primary" : "text-muted-foreground"
                )} />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={() => setFocusedField("email")}
                  onBlur={() => setFocusedField(null)}
                  placeholder="you@example.com"
                  autoComplete="email"
                  className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="text-sm font-medium text-foreground">
                  Password
                </label>
                <Link
                  href="/forgot-password"
                  className="text-xs text-primary hover:text-primary/80 transition-colors hover:underline"
                >
                  Forgot password?
                </Link>
              </div>
              <div
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl border transition-all duration-200",
                  focusedField === "password"
                    ? "border-primary/60 bg-secondary shadow-sm shadow-primary/10"
                    : "border-border/60 bg-secondary/50 hover:border-border"
                )}
              >
                <Lock className={cn(
                  "w-4 h-4 flex-shrink-0 transition-colors",
                  focusedField === "password" ? "text-primary" : "text-muted-foreground"
                )} />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onFocus={() => setFocusedField("password")}
                  onBlur={() => setFocusedField(null)}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-muted-foreground hover:text-foreground transition-colors p-0.5 rounded"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Remember me */}
            <div className="flex items-center gap-2.5 pt-1">
              <div className="relative">
                <input
                  id="remember"
                  type="checkbox"
                  className="peer w-4 h-4 rounded border-border/60 bg-secondary accent-primary cursor-pointer"
                />
              </div>
              <label htmlFor="remember" className="text-sm text-muted-foreground cursor-pointer hover:text-foreground transition-colors">
                Keep me signed in
              </label>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className={cn(
                "w-full flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-sm transition-all mt-2",
                loading
                  ? "bg-primary/60 text-primary-foreground cursor-not-allowed"
                  : "bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-[1.02] hover:shadow-lg hover:shadow-primary/25 active:scale-100"
              )}
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Signing in...
                </>
              ) : (
                <>
                  Sign In
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </div>

        {/* Footer link */}
        <p className="mt-6 text-center text-sm text-muted-foreground">
          {"Don't have an account?"}{" "}
          <Link href="/signup" className="text-primary font-semibold hover:text-primary/80 transition-colors hover:underline">
            Create one free
          </Link>
        </p>
      </div>
    </div>
  )
}
