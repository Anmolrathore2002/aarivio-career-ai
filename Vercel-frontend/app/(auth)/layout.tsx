import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "CareerAI — AI-Powered Career Platform",
  description: "Land your dream job faster with AI-powered resume analysis, ATS scoring, interview prep, and personalized career mentorship.",
}

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      {/* Ambient background effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-60 -right-60 h-[600px] w-[600px] rounded-full bg-primary/15 blur-[140px]" />
        <div className="absolute top-1/2 -left-60 h-[500px] w-[500px] rounded-full bg-accent/10 blur-[120px]" />
        <div className="absolute -bottom-60 right-1/3 h-[400px] w-[400px] rounded-full bg-primary/8 blur-[120px]" />
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>
      {children}
    </div>
  )
}
