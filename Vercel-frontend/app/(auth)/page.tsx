"use client"

import Link from "next/link"
import {
  Sparkles,
  FileText,
  Target,
  BarChart3,
  MessageSquare,
  Users,
  ArrowRight,
  CheckCircle2,
  Star,
  Zap,
  Shield,
  TrendingUp,
  ChevronRight,
} from "lucide-react"
import { cn } from "@/lib/utils"

const features = [
  {
    icon: FileText,
    title: "AI Resume Analysis",
    description: "Upload your resume and get instant AI-powered feedback to make it stand out to recruiters.",
    color: "from-blue-500/20 to-cyan-500/20",
    iconColor: "text-blue-400",
    border: "hover:border-blue-500/30",
  },
  {
    icon: Target,
    title: "ATS Score Optimization",
    description: "Ensure your resume passes Applicant Tracking Systems with real-time compatibility scoring.",
    color: "from-green-500/20 to-emerald-500/20",
    iconColor: "text-green-400",
    border: "hover:border-green-500/30",
  },
  {
    icon: BarChart3,
    title: "Skill Gap Visualization",
    description: "Identify exactly which skills you need to land your target role with interactive gap analysis.",
    color: "from-purple-500/20 to-pink-500/20",
    iconColor: "text-purple-400",
    border: "hover:border-purple-500/30",
  },
  {
    icon: MessageSquare,
    title: "AI Interview Practice",
    description: "Practice with role-specific interview questions and receive instant AI coaching feedback.",
    color: "from-amber-500/20 to-orange-500/20",
    iconColor: "text-amber-400",
    border: "hover:border-amber-500/30",
  },
  {
    icon: Sparkles,
    title: "Performance Feedback",
    description: "Get detailed scores, strengths, and actionable improvement tips after every session.",
    color: "from-primary/20 to-accent/20",
    iconColor: "text-primary",
    border: "hover:border-primary/30",
  },
  {
    icon: Users,
    title: "AI Career Mentor",
    description: "Chat with your personal AI career advisor for guidance, strategy, and career planning.",
    color: "from-teal-500/20 to-cyan-500/20",
    iconColor: "text-teal-400",
    border: "hover:border-teal-500/30",
  },
]

const stats = [
  { value: "50K+", label: "Job Seekers" },
  { value: "94%", label: "Interview Rate" },
  { value: "3x", label: "Faster Hiring" },
  { value: "4.9", label: "User Rating" },
]

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Software Engineer at Google",
    avatar: "SC",
    gradient: "from-blue-500 to-cyan-500",
    rating: 5,
    text: "CareerAI helped me identify the exact skill gaps I needed to close. Landed my dream job at Google within 6 weeks of using the platform.",
  },
  {
    name: "Marcus Johnson",
    role: "Product Manager at Stripe",
    avatar: "MJ",
    gradient: "from-purple-500 to-pink-500",
    rating: 5,
    text: "The AI interview practice is phenomenal. I went from failing phone screens to confidently acing final rounds. My salary increased by 40%.",
  },
  {
    name: "Priya Patel",
    role: "Data Scientist at OpenAI",
    avatar: "PP",
    gradient: "from-green-500 to-teal-500",
    rating: 5,
    text: "The ATS score feature alone was worth it. My resume went from 52% to 91% compatibility and I started getting callbacks immediately.",
  },
]

const pricingPlans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Get started with basic AI career tools",
    features: ["3 resume analyses/month", "Basic ATS scoring", "5 interview questions", "Community support"],
    cta: "Get Started Free",
    href: "/signup",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$19",
    period: "per month",
    description: "Everything you need to land your dream job",
    features: [
      "Unlimited resume analyses",
      "Advanced ATS optimization",
      "Unlimited interview practice",
      "AI career mentor (unlimited)",
      "Skill gap roadmaps",
      "Priority support",
    ],
    cta: "Start Free Trial",
    href: "/signup",
    highlighted: true,
  },
  {
    name: "Team",
    price: "$49",
    period: "per month",
    description: "For career coaches and recruiting teams",
    features: [
      "Everything in Pro",
      "Up to 10 members",
      "Team analytics dashboard",
      "Custom branding",
      "API access",
      "Dedicated account manager",
    ],
    cta: "Contact Sales",
    href: "/signup",
    highlighted: false,
  },
]

export default function LandingPage() {
  return (
    <div className="relative">
      {/* Nav */}
      <nav className="sticky top-0 z-50 h-16 flex items-center justify-between px-6 md:px-10 lg:px-16 glass border-b border-border/50">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center glow-primary group-hover:scale-110 transition-transform">
            <Sparkles className="w-4.5 h-4.5 text-white" />
          </div>
          <span className="text-lg font-bold text-foreground">CareerAI</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {["Features", "Pricing", "Testimonials"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors font-medium"
            >
              {item}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="hidden sm:inline-flex text-sm font-medium text-muted-foreground hover:text-foreground transition-colors px-4 py-2 rounded-xl hover:bg-secondary"
          >
            Sign In
          </Link>
          <Link
            href="/signup"
            className="inline-flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 transition-all hover:scale-105 hover:shadow-lg hover:shadow-primary/25 active:scale-100"
          >
            Get Started
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative px-6 md:px-10 lg:px-16 pt-20 pb-24 md:pt-28 md:pb-32 flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-semibold mb-6 hover:bg-primary/20 transition-colors cursor-default">
          <Zap className="w-3.5 h-3.5" />
          Powered by GPT-4 &amp; Advanced AI
        </div>

        <h1 className="max-w-4xl text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-foreground text-balance leading-[1.1]">
          Land Your Dream Job{" "}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
            10x Faster
          </span>{" "}
          with AI
        </h1>

        <p className="mt-6 max-w-2xl text-base sm:text-lg text-muted-foreground text-pretty leading-relaxed">
          CareerAI analyzes your resume, optimizes for ATS systems, identifies skill gaps, and coaches you through interview prep — all powered by cutting-edge artificial intelligence.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center gap-4">
          <Link
            href="/signup"
            className="flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-primary text-primary-foreground font-semibold text-base hover:bg-primary/90 transition-all hover:scale-105 hover:shadow-xl hover:shadow-primary/30 active:scale-100 w-full sm:w-auto justify-center"
          >
            <Sparkles className="w-5 h-5" />
            Start for Free
          </Link>
          <Link
            href="/login"
            className="flex items-center gap-2 px-7 py-3.5 rounded-xl glass border border-border/60 text-foreground font-semibold text-base hover:border-primary/40 hover:bg-secondary/50 transition-all hover:scale-105 active:scale-100 w-full sm:w-auto justify-center"
          >
            Sign In
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <p className="mt-5 text-xs text-muted-foreground">
          No credit card required &bull; Free forever plan available
        </p>

        {/* Stats row */}
        <div className="mt-16 w-full max-w-3xl grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="glass-card rounded-xl p-4 flex flex-col items-center hover:border-primary/30 transition-all hover:scale-105 cursor-default"
            >
              <span className="text-2xl sm:text-3xl font-extrabold text-foreground">{stat.value}</span>
              <span className="text-xs text-muted-foreground mt-1">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="px-6 md:px-10 lg:px-16 py-20 md:py-28">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-accent/30 bg-accent/10 text-accent text-xs font-semibold mb-4">
              <Shield className="w-3.5 h-3.5" />
              All-in-One Platform
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground text-balance">
              Every tool you need to{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
                get hired
              </span>
            </h2>
            <p className="mt-4 max-w-xl mx-auto text-muted-foreground text-pretty">
              From resume to offer letter, CareerAI guides every step of your job search journey with intelligent, personalized recommendations.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((feature) => {
              const Icon = feature.icon
              return (
                <div
                  key={feature.title}
                  className={cn(
                    "glass-card rounded-2xl p-6 border border-border/50 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl cursor-default group",
                    feature.border
                  )}
                >
                  <div
                    className={cn(
                      "w-12 h-12 rounded-xl bg-gradient-to-br flex items-center justify-center mb-5 group-hover:scale-110 transition-transform",
                      feature.color
                    )}
                  >
                    <Icon className={cn("w-6 h-6", feature.iconColor)} />
                  </div>
                  <h3 className="text-base font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="px-6 md:px-10 lg:px-16 py-20 md:py-28">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-semibold mb-4">
              <Star className="w-3.5 h-3.5" />
              Real Success Stories
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground text-balance">
              Loved by{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
                50,000+
              </span>{" "}
              job seekers
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="glass-card rounded-2xl p-6 border border-border/50 hover:border-primary/30 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl cursor-default"
              >
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5">&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div
                    className={cn(
                      "w-10 h-10 rounded-full bg-gradient-to-br flex items-center justify-center text-white text-xs font-semibold flex-shrink-0",
                      t.gradient
                    )}
                  >
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="px-6 md:px-10 lg:px-16 py-20 md:py-28">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-accent/30 bg-accent/10 text-accent text-xs font-semibold mb-4">
              <TrendingUp className="w-3.5 h-3.5" />
              Simple Pricing
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground text-balance">
              Invest in your{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
                career
              </span>
            </h2>
            <p className="mt-4 text-muted-foreground">
              Start free. Upgrade when you&apos;re ready.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-start">
            {pricingPlans.map((plan) => (
              <div
                key={plan.name}
                className={cn(
                  "rounded-2xl p-6 border transition-all duration-300 hover:scale-[1.02]",
                  plan.highlighted
                    ? "glass border-primary/50 glow-primary relative"
                    : "glass-card border-border/50 hover:border-primary/30 hover:shadow-xl"
                )}
              >
                {plan.highlighted && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-primary text-primary-foreground text-xs font-semibold whitespace-nowrap">
                    Most Popular
                  </div>
                )}
                <h3 className="text-base font-bold text-foreground">{plan.name}</h3>
                <div className="mt-3 flex items-end gap-1">
                  <span className="text-4xl font-extrabold text-foreground">{plan.price}</span>
                  <span className="text-sm text-muted-foreground mb-1">/{plan.period}</span>
                </div>
                <p className="mt-2 text-xs text-muted-foreground">{plan.description}</p>

                <ul className="mt-6 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2.5 text-sm text-muted-foreground">
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>

                <Link
                  href={plan.href}
                  className={cn(
                    "mt-8 flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-semibold text-sm transition-all hover:scale-105 active:scale-100",
                    plan.highlighted
                      ? "bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25"
                      : "bg-secondary text-foreground hover:bg-secondary/80 hover:border-primary/30 border border-border/50"
                  )}
                >
                  {plan.cta}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="px-6 md:px-10 lg:px-16 py-16 md:py-24">
        <div className="max-w-4xl mx-auto glass rounded-3xl border border-primary/20 p-10 md:p-16 text-center glow-primary relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 pointer-events-none" />
          <h2 className="relative text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground text-balance">
            Ready to accelerate your career?
          </h2>
          <p className="relative mt-4 text-muted-foreground max-w-xl mx-auto text-pretty">
            Join 50,000+ professionals who have already transformed their job search with CareerAI.
          </p>
          <div className="relative mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/signup"
              className="flex items-center gap-2.5 px-8 py-3.5 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all hover:scale-105 hover:shadow-xl hover:shadow-primary/30 active:scale-100 w-full sm:w-auto justify-center"
            >
              <Sparkles className="w-5 h-5" />
              Get Started — It&apos;s Free
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 md:px-10 lg:px-16 py-8 border-t border-border/50">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-foreground">CareerAI</span>
          </div>
          <p className="text-xs text-muted-foreground text-center">
            &copy; 2026 CareerAI. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            {["Privacy", "Terms", "Contact"].map((item) => (
              <a key={item} href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  )
}
