"use client"

import { useState } from "react"
import Link from "next/link"
import {
  Sparkles,
  Mail,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Loader2,
  KeyRound,
} from "lucide-react"
import { cn } from "@/lib/utils"

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("")
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState("")
  const [focused, setFocused] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    if (!email) {
      setError("Please enter your email address.")
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.")
      return
    }
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1500))
    setLoading(false)
    setSent(true)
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

          {!sent ? (
            <>
              <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-5">
                <KeyRound className="w-8 h-8 text-primary" />
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
                Forgot password?
              </h1>
              <p className="mt-2 text-sm text-muted-foreground text-center text-pretty max-w-xs">
                No worries! Enter your email and we&apos;ll send you a reset link.
              </p>
            </>
          ) : (
            <>
              <div className="w-16 h-16 rounded-2xl bg-green-500/10 border border-green-500/20 flex items-center justify-center mb-5">
                <CheckCircle2 className="w-8 h-8 text-green-500" />
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
                Check your email
              </h1>
              <p className="mt-2 text-sm text-muted-foreground text-center text-pretty max-w-xs">
                We&apos;ve sent a password reset link to{" "}
                <span className="font-semibold text-foreground">{email}</span>
              </p>
            </>
          )}
        </div>

        {/* Card */}
        <div className="glass-card rounded-2xl border border-border/60 p-6 sm:p-8 shadow-2xl">
          {!sent ? (
            <>
              {error && (
                <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-sm mb-5">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label htmlFor="email" className="text-sm font-medium text-foreground">
                    Email address
                  </label>
                  <div className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded-xl border transition-all duration-200",
                    focused
                      ? "border-primary/60 bg-secondary shadow-sm shadow-primary/10"
                      : "border-border/60 bg-secondary/50 hover:border-border"
                  )}>
                    <Mail className={cn("w-4 h-4 flex-shrink-0 transition-colors", focused ? "text-primary" : "text-muted-foreground")} />
                    <input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      onFocus={() => setFocused(true)}
                      onBlur={() => setFocused(false)}
                      placeholder="you@example.com"
                      autoComplete="email"
                      className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className={cn(
                    "w-full flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-sm transition-all",
                    loading
                      ? "bg-primary/60 text-primary-foreground cursor-not-allowed"
                      : "bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-[1.02] hover:shadow-lg hover:shadow-primary/25 active:scale-100"
                  )}
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Sending reset link...
                    </>
                  ) : (
                    <>
                      Send Reset Link
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            </>
          ) : (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/20">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {"Didn't receive the email? Check your spam folder, or"}{" "}
                  <button
                    onClick={() => { setSent(false); setEmail("") }}
                    className="text-primary hover:underline font-medium"
                  >
                    try a different email address
                  </button>
                  .
                </p>
              </div>

              <p className="text-xs text-muted-foreground text-center">
                The link will expire in 15 minutes.
              </p>

              <button
                onClick={() => { setSent(false); setEmail("") }}
                className="w-full flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-sm bg-secondary border border-border/60 text-foreground hover:bg-secondary/80 hover:border-primary/30 hover:scale-[1.02] transition-all active:scale-100"
              >
                Resend email
              </button>
            </div>
          )}
        </div>

        <div className="mt-6 text-center">
          <Link
            href="/login"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            Back to sign in
          </Link>
        </div>
      </div>
    </div>
  )
}
