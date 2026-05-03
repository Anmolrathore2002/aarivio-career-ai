"use client"

import { useState } from "react"
import Link from "next/link"
import {
  Sparkles,
  Mail,
  Lock,
  Eye,
  EyeOff,
  User,
  ArrowRight,
  Github,
  Chrome,
  AlertCircle,
  Loader2,
  CheckCircle2,
  Briefcase,
} from "lucide-react"
import { cn } from "@/lib/utils"

const roles = ["Job Seeker", "Recent Graduate", "Career Changer", "Freelancer", "Other"]

const passwordStrengthLevels = [
  { label: "Weak", color: "bg-destructive", min: 1 },
  { label: "Fair", color: "bg-amber-500", min: 2 },
  { label: "Good", color: "bg-yellow-400", min: 3 },
  { label: "Strong", color: "bg-green-500", min: 4 },
]

function getPasswordStrength(password: string): number {
  let score = 0
  if (password.length >= 8) score++
  if (/[A-Z]/.test(password)) score++
  if (/[0-9]/.test(password)) score++
  if (/[^A-Za-z0-9]/.test(password)) score++
  return score
}

export default function SignupPage() {
  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [selectedRole, setSelectedRole] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [agreed, setAgreed] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [focusedField, setFocusedField] = useState<string | null>(null)

  const passwordStrength = getPasswordStrength(password)
  const strengthLevel = passwordStrengthLevels.find((l) => passwordStrength >= l.min) ?? null

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!fullName || !email || !password || !confirmPassword) {
      setError("Please fill in all required fields.")
      return
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.")
      return
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters.")
      return
    }
    if (!agreed) {
      setError("Please accept the terms and privacy policy.")
      return
    }

    setLoading(true)
    await new Promise((r) => setTimeout(r, 1800))
    setLoading(false)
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
            Create your account
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Start your AI-powered career journey today
          </p>
        </div>

        {/* Card */}
        <div className="glass-card rounded-2xl border border-border/60 p-6 sm:p-8 shadow-2xl">
          {/* Social Signups */}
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
            <span className="text-xs text-muted-foreground font-medium">or sign up with email</span>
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
            {/* Full Name */}
            <div className="space-y-1.5">
              <label htmlFor="fullName" className="text-sm font-medium text-foreground">
                Full name <span className="text-destructive">*</span>
              </label>
              <div className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl border transition-all duration-200",
                focusedField === "fullName"
                  ? "border-primary/60 bg-secondary shadow-sm shadow-primary/10"
                  : "border-border/60 bg-secondary/50 hover:border-border"
              )}>
                <User className={cn("w-4 h-4 flex-shrink-0 transition-colors", focusedField === "fullName" ? "text-primary" : "text-muted-foreground")} />
                <input
                  id="fullName"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  onFocus={() => setFocusedField("fullName")}
                  onBlur={() => setFocusedField(null)}
                  placeholder="John Doe"
                  autoComplete="name"
                  className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
                />
              </div>
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <label htmlFor="email" className="text-sm font-medium text-foreground">
                Email address <span className="text-destructive">*</span>
              </label>
              <div className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl border transition-all duration-200",
                focusedField === "email"
                  ? "border-primary/60 bg-secondary shadow-sm shadow-primary/10"
                  : "border-border/60 bg-secondary/50 hover:border-border"
              )}>
                <Mail className={cn("w-4 h-4 flex-shrink-0 transition-colors", focusedField === "email" ? "text-primary" : "text-muted-foreground")} />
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

            {/* Role selector */}
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-foreground">
                I am a <span className="text-muted-foreground font-normal">(optional)</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {roles.map((role) => (
                  <button
                    key={role}
                    type="button"
                    onClick={() => setSelectedRole(role === selectedRole ? "" : role)}
                    className={cn(
                      "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all hover:scale-105 active:scale-100",
                      selectedRole === role
                        ? "border-primary/60 bg-primary/15 text-primary"
                        : "border-border/60 bg-secondary/50 text-muted-foreground hover:border-primary/30 hover:text-foreground"
                    )}
                  >
                    <Briefcase className="w-3 h-3" />
                    {role}
                  </button>
                ))}
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <label htmlFor="password" className="text-sm font-medium text-foreground">
                Password <span className="text-destructive">*</span>
              </label>
              <div className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl border transition-all duration-200",
                focusedField === "password"
                  ? "border-primary/60 bg-secondary shadow-sm shadow-primary/10"
                  : "border-border/60 bg-secondary/50 hover:border-border"
              )}>
                <Lock className={cn("w-4 h-4 flex-shrink-0 transition-colors", focusedField === "password" ? "text-primary" : "text-muted-foreground")} />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onFocus={() => setFocusedField("password")}
                  onBlur={() => setFocusedField(null)}
                  placeholder="Min. 8 characters"
                  autoComplete="new-password"
                  className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="text-muted-foreground hover:text-foreground transition-colors p-0.5">
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {/* Strength meter */}
              {password.length > 0 && (
                <div className="space-y-1.5 pt-1">
                  <div className="flex gap-1">
                    {[1, 2, 3, 4].map((level) => (
                      <div
                        key={level}
                        className={cn(
                          "flex-1 h-1.5 rounded-full transition-all duration-300",
                          passwordStrength >= level
                            ? passwordStrength <= 1 ? "bg-destructive" : passwordStrength === 2 ? "bg-amber-500" : passwordStrength === 3 ? "bg-yellow-400" : "bg-green-500"
                            : "bg-border/60"
                        )}
                      />
                    ))}
                  </div>
                  {strengthLevel && (
                    <p className={cn(
                      "text-xs font-medium",
                      passwordStrength <= 1 ? "text-destructive" : passwordStrength === 2 ? "text-amber-500" : passwordStrength === 3 ? "text-yellow-400" : "text-green-500"
                    )}>
                      {strengthLevel.label} password
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Confirm Password */}
            <div className="space-y-1.5">
              <label htmlFor="confirmPassword" className="text-sm font-medium text-foreground">
                Confirm password <span className="text-destructive">*</span>
              </label>
              <div className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl border transition-all duration-200",
                focusedField === "confirm"
                  ? confirmPassword && password !== confirmPassword
                    ? "border-destructive/60 bg-secondary shadow-sm shadow-destructive/10"
                    : "border-primary/60 bg-secondary shadow-sm shadow-primary/10"
                  : "border-border/60 bg-secondary/50 hover:border-border"
              )}>
                <Lock className={cn(
                  "w-4 h-4 flex-shrink-0 transition-colors",
                  focusedField === "confirm"
                    ? confirmPassword && password !== confirmPassword ? "text-destructive" : "text-primary"
                    : "text-muted-foreground"
                )} />
                <input
                  id="confirmPassword"
                  type={showConfirm ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  onFocus={() => setFocusedField("confirm")}
                  onBlur={() => setFocusedField(null)}
                  placeholder="Repeat your password"
                  autoComplete="new-password"
                  className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
                />
                {confirmPassword && password === confirmPassword ? (
                  <CheckCircle2 className="w-4 h-4 text-green-500" />
                ) : (
                  <button type="button" onClick={() => setShowConfirm(!showConfirm)} className="text-muted-foreground hover:text-foreground transition-colors p-0.5">
                    {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                )}
              </div>
            </div>

            {/* Terms */}
            <div className="flex items-start gap-2.5 pt-1">
              <input
                id="agree"
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="w-4 h-4 mt-0.5 rounded border-border/60 bg-secondary accent-primary cursor-pointer flex-shrink-0"
              />
              <label htmlFor="agree" className="text-xs text-muted-foreground cursor-pointer leading-relaxed">
                I agree to the{" "}
                <a href="#" className="text-primary hover:underline">Terms of Service</a>
                {" "}and{" "}
                <a href="#" className="text-primary hover:underline">Privacy Policy</a>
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
                  Creating account...
                </>
              ) : (
                <>
                  Create Account
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </div>

        {/* Footer link */}
        <p className="mt-6 text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link href="/login" className="text-primary font-semibold hover:text-primary/80 transition-colors hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  )
}
