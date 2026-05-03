"use client"

import { useState, useRef, useEffect } from "react"
import Link from "next/link"
import { 
  Send, 
  Bot, 
  User, 
  Sparkles, 
  Paperclip, 
  MoreHorizontal,
  ArrowLeft,
  Phone,
  Video,
  Search,
  Mic,
  Image as ImageIcon,
  ThumbsUp,
  ThumbsDown,
  Copy,
  RotateCcw,
  ChevronRight
} from "lucide-react"
import { cn } from "@/lib/utils"

interface Message {
  id: number
  role: "user" | "assistant"
  content: string
  timestamp: Date
  reactions?: { liked?: boolean; disliked?: boolean }
}

const initialMessages: Message[] = [
  {
    id: 1,
    role: "assistant",
    content: "Hello John! I'm your AI Career Mentor, powered by advanced language models. I'm here to help you with:\n\n- Resume optimization and feedback\n- Interview preparation and practice\n- Career advice and job search strategies\n- Salary negotiation tips\n- Skill development guidance\n\nHow can I assist you today?",
    timestamp: new Date(Date.now() - 60000),
  },
]

const suggestedQuestions = [
  "How can I improve my resume?",
  "Tips for technical interviews",
  "Salary negotiation strategies",
  "Career path in tech",
  "How to answer behavioral questions?",
  "Best skills to learn in 2024",
]

const quickTopics = [
  { label: "Resume Help", icon: "📄" },
  { label: "Interview Tips", icon: "💡" },
  { label: "Career Advice", icon: "🎯" },
  { label: "Salary Talk", icon: "💰" },
]

export default function MentorPage() {
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [isRecording, setIsRecording] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = () => {
    if (!input.trim()) return

    const userMessage: Message = {
      id: messages.length + 1,
      role: "user",
      content: input,
      timestamp: new Date(),
    }

    setMessages(prev => [...prev, userMessage])
    setInput("")
    setIsTyping(true)

    setTimeout(() => {
      const aiResponse: Message = {
        id: messages.length + 2,
        role: "assistant",
        content: getAIResponse(input),
        timestamp: new Date(),
      }
      setMessages(prev => [...prev, aiResponse])
      setIsTyping(false)
    }, 1500)
  }

  const handleSuggestedQuestion = (question: string) => {
    setInput(question)
    inputRef.current?.focus()
  }

  const handleReaction = (messageId: number, reaction: "liked" | "disliked") => {
    setMessages(prev => prev.map(msg => {
      if (msg.id === messageId) {
        return {
          ...msg,
          reactions: {
            liked: reaction === "liked" ? !msg.reactions?.liked : false,
            disliked: reaction === "disliked" ? !msg.reactions?.disliked : false,
          }
        }
      }
      return msg
    }))
  }

  const copyMessage = (content: string) => {
    navigator.clipboard.writeText(content)
  }

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-4">
          <Link 
            href="/dashboard"
            className="w-10 h-10 rounded-lg bg-secondary/50 flex items-center justify-center hover:bg-secondary transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-muted-foreground" />
          </Link>
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Bot className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-green-500 border-2 border-background" />
            </div>
            <div>
              <h1 className="text-lg font-semibold text-foreground">AI Career Mentor</h1>
              <p className="text-xs text-green-500 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                Online
              </p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs font-medium text-primary">GPT-4 Powered</span>
          </div>
          <button className="w-10 h-10 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors">
            <Phone className="w-5 h-5 text-muted-foreground" />
          </button>
          <button className="w-10 h-10 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors">
            <Video className="w-5 h-5 text-muted-foreground" />
          </button>
          <button className="w-10 h-10 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors">
            <Search className="w-5 h-5 text-muted-foreground" />
          </button>
          <button className="w-10 h-10 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors">
            <MoreHorizontal className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>
      </div>

      {/* Quick Topics */}
      <div className="flex items-center gap-2 mb-4 overflow-x-auto pb-2 scrollbar-none">
        {quickTopics.map((topic, idx) => (
          <button
            key={idx}
            onClick={() => handleSuggestedQuestion(`Tell me about ${topic.label.toLowerCase()}`)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-secondary/50 hover:bg-secondary border border-border/30 hover:border-primary/30 transition-all whitespace-nowrap group"
          >
            <span>{topic.icon}</span>
            <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
              {topic.label}
            </span>
          </button>
        ))}
      </div>

      {/* Chat Container */}
      <div className="flex-1 glass-card rounded-xl overflow-hidden flex flex-col">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          {messages.map((message) => (
            <div
              key={message.id}
              className={cn(
                "flex gap-3 group",
                message.role === "user" && "flex-row-reverse"
              )}
            >
              <div className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0",
                message.role === "assistant"
                  ? "bg-gradient-to-br from-primary to-accent"
                  : "bg-secondary"
              )}>
                {message.role === "assistant" ? (
                  <Bot className="w-5 h-5 text-primary-foreground" />
                ) : (
                  <User className="w-5 h-5 text-foreground" />
                )}
              </div>
              <div className="flex flex-col max-w-[80%] sm:max-w-[70%]">
                <div className={cn(
                  "px-4 py-3 rounded-2xl text-sm",
                  message.role === "assistant"
                    ? "bg-secondary/50 text-foreground rounded-tl-sm"
                    : "bg-primary text-primary-foreground rounded-tr-sm"
                )}>
                  <p className="leading-relaxed whitespace-pre-line">{message.content}</p>
                </div>
                
                {/* Message Footer */}
                <div className={cn(
                  "flex items-center gap-2 mt-1.5 px-1",
                  message.role === "user" && "flex-row-reverse"
                )}>
                  <span className="text-[10px] text-muted-foreground">
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                  
                  {message.role === "assistant" && (
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => handleReaction(message.id, "liked")}
                        className={cn(
                          "w-6 h-6 rounded flex items-center justify-center hover:bg-secondary transition-colors",
                          message.reactions?.liked && "text-green-400"
                        )}
                      >
                        <ThumbsUp className="w-3 h-3" />
                      </button>
                      <button 
                        onClick={() => handleReaction(message.id, "disliked")}
                        className={cn(
                          "w-6 h-6 rounded flex items-center justify-center hover:bg-secondary transition-colors",
                          message.reactions?.disliked && "text-red-400"
                        )}
                      >
                        <ThumbsDown className="w-3 h-3" />
                      </button>
                      <button 
                        onClick={() => copyMessage(message.content)}
                        className="w-6 h-6 rounded flex items-center justify-center hover:bg-secondary transition-colors"
                      >
                        <Copy className="w-3 h-3" />
                      </button>
                      <button className="w-6 h-6 rounded flex items-center justify-center hover:bg-secondary transition-colors">
                        <RotateCcw className="w-3 h-3" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0">
                <Bot className="w-5 h-5 text-primary-foreground" />
              </div>
              <div className="bg-secondary/50 px-4 py-3 rounded-2xl rounded-tl-sm">
                <div className="flex gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "0ms" }} />
                  <span className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "150ms" }} />
                  <span className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Questions */}
        <div className="px-4 sm:px-6 pb-2">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
            {suggestedQuestions.map((question, idx) => (
              <button
                key={idx}
                onClick={() => handleSuggestedQuestion(question)}
                className="flex-shrink-0 flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium bg-secondary/50 text-muted-foreground hover:text-foreground hover:bg-secondary border border-border/30 hover:border-primary/30 transition-all group"
              >
                <span>{question}</span>
                <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            ))}
          </div>
        </div>

        {/* Input */}
        <div className="px-4 sm:px-6 pb-4 sm:pb-6">
          <div className="flex items-center gap-2 p-2 sm:p-3 rounded-xl bg-secondary/30 border border-border/30 focus-within:border-primary/50 transition-colors">
            <button className="w-9 h-9 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors flex-shrink-0">
              <Paperclip className="w-4 h-4 text-muted-foreground hover:text-foreground" />
            </button>
            <button className="w-9 h-9 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors flex-shrink-0">
              <ImageIcon className="w-4 h-4 text-muted-foreground hover:text-foreground" />
            </button>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && handleSend()}
              placeholder="Ask your career mentor anything..."
              className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none min-w-0"
            />
            <button
              onClick={() => setIsRecording(!isRecording)}
              className={cn(
                "w-9 h-9 rounded-lg flex items-center justify-center transition-all flex-shrink-0",
                isRecording
                  ? "bg-red-500 text-white animate-pulse"
                  : "hover:bg-secondary"
              )}
            >
              <Mic className={cn("w-4 h-4", !isRecording && "text-muted-foreground hover:text-foreground")} />
            </button>
            <button
              onClick={handleSend}
              disabled={!input.trim()}
              className={cn(
                "w-9 h-9 rounded-lg flex items-center justify-center transition-all flex-shrink-0",
                input.trim()
                  ? "bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-105"
                  : "bg-secondary text-muted-foreground"
              )}
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
          <p className="text-[10px] text-muted-foreground text-center mt-2">
            AI responses are generated and may not always be accurate. Verify important information.
          </p>
        </div>
      </div>
    </div>
  )
}

function getAIResponse(input: string): string {
  const lowerInput = input.toLowerCase()

  if (lowerInput.includes("resume")) {
    return "Great question! Here are my top recommendations for improving your resume:\n\n1. **Use Strong Action Verbs** - Start bullet points with words like 'developed', 'led', 'achieved', 'implemented'\n\n2. **Quantify Achievements** - Add specific numbers: 'Increased sales by 25%' instead of 'Improved sales'\n\n3. **Tailor Keywords** - Match keywords from job descriptions to pass ATS filters\n\n4. **Keep it Concise** - Aim for 1-2 pages maximum\n\n5. **Modern Formatting** - Use clean, professional fonts and consistent spacing\n\nWould you like me to analyze your current resume or dive deeper into any of these areas?"
  }

  if (lowerInput.includes("interview")) {
    return "Here's my comprehensive guide for acing technical interviews:\n\n**Before the Interview:**\n- Research the company thoroughly\n- Review the job description and requirements\n- Prepare 5-7 STAR method stories\n\n**During the Interview:**\n- Think out loud when solving problems\n- Ask clarifying questions before diving in\n- Discuss trade-offs in your solutions\n\n**Technical Preparation:**\n- Practice coding problems daily (LeetCode, HackerRank)\n- Review system design fundamentals\n- Brush up on data structures & algorithms\n\nWant me to give you some practice questions or help you prepare stories for behavioral questions?"
  }

  if (lowerInput.includes("salary") || lowerInput.includes("negotiat")) {
    return "Salary negotiation is crucial! Here's my proven strategy:\n\n**Research Phase:**\n- Check Glassdoor, Levels.fyi, and LinkedIn Salary\n- Talk to people in similar roles\n- Consider total compensation (base + stock + bonus)\n\n**Negotiation Tips:**\n1. Never give the first number - let them make an offer\n2. Express enthusiasm before negotiating\n3. Ask: 'Is there flexibility in the compensation?'\n4. Consider negotiating other benefits (signing bonus, PTO, remote work)\n5. Always get offers in writing\n\n**Sample Script:**\n'Thank you for the offer! I'm very excited about this opportunity. Based on my research and experience, I was expecting something in the range of [X-Y]. Is there room to discuss the compensation?'\n\nWhat's your target role and level? I can give more specific guidance."
  }

  if (lowerInput.includes("career") || lowerInput.includes("path")) {
    return "Based on current market trends, here are the hottest career paths in tech:\n\n**High-Growth Areas:**\n- AI/ML Engineering - Massive demand, high salaries\n- Cloud Architecture - AWS, GCP, Azure expertise\n- DevOps/SRE - Critical for modern companies\n- Full-Stack Development - Always in demand\n- Data Engineering - Growing rapidly\n\n**Your Skills Analysis:**\nBased on your profile, your React and TypeScript skills are highly valuable! Consider:\n- Adding backend skills (Node.js, Python)\n- Learning cloud platforms (AWS certifications)\n- Exploring AI/ML basics\n\nWould you like me to create a personalized growth roadmap for your career goals?"
  }

  return "That's a great question! I'd be happy to help you with that.\n\nCould you provide more details about your specific situation or goals? For example:\n\n- What role are you targeting?\n- What's your current experience level?\n- Any specific challenges you're facing?\n\nThe more context you give me, the more tailored and actionable advice I can provide. I'm here to help you succeed in your career journey! 🚀"
}
