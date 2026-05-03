"use client"

import { useState, useCallback } from "react"
import Link from "next/link"
import { 
  Upload, 
  FileText, 
  X, 
  CheckCircle2, 
  Loader2, 
  ArrowLeft,
  Download,
  Eye,
  Trash2,
  Sparkles,
  AlertCircle
} from "lucide-react"
import { cn } from "@/lib/utils"

interface UploadedFile {
  id: string
  name: string
  size: string
  status: "uploading" | "analyzing" | "complete" | "error"
  progress: number
  atsScore?: number
  uploadDate: Date
}

const initialFiles: UploadedFile[] = [
  { 
    id: "1",
    name: "resume_v2.pdf", 
    size: "245 KB", 
    status: "complete", 
    progress: 100,
    atsScore: 85,
    uploadDate: new Date(Date.now() - 86400000)
  },
  { 
    id: "2",
    name: "resume_tech.pdf", 
    size: "312 KB", 
    status: "complete", 
    progress: 100,
    atsScore: 78,
    uploadDate: new Date(Date.now() - 172800000)
  },
]

const tips = [
  "Use strong action verbs like 'developed', 'led', 'achieved'",
  "Quantify your achievements with specific numbers",
  "Tailor keywords to match job descriptions",
  "Keep formatting simple and ATS-friendly",
  "Include relevant technical skills prominently",
]

export default function ResumePage() {
  const [isDragging, setIsDragging] = useState(false)
  const [files, setFiles] = useState<UploadedFile[]>(initialFiles)
  const [selectedFile, setSelectedFile] = useState<string | null>(null)

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const simulateUpload = (file: File) => {
    const newFile: UploadedFile = {
      id: Date.now().toString(),
      name: file.name,
      size: `${Math.round(file.size / 1024)} KB`,
      status: "uploading",
      progress: 0,
      uploadDate: new Date(),
    }
    setFiles(prev => [newFile, ...prev])

    let progress = 0
    const interval = setInterval(() => {
      progress += 10
      if (progress >= 100) {
        clearInterval(interval)
        setFiles(prev =>
          prev.map(f =>
            f.id === newFile.id
              ? { ...f, status: "analyzing", progress: 100 }
              : f
          )
        )
        // Simulate AI analysis
        setTimeout(() => {
          setFiles(prev =>
            prev.map(f =>
              f.id === newFile.id
                ? { ...f, status: "complete", atsScore: Math.floor(Math.random() * 20) + 70 }
                : f
            )
          )
        }, 2000)
      } else {
        setFiles(prev =>
          prev.map(f =>
            f.id === newFile.id
              ? { ...f, progress }
              : f
          )
        )
      }
    }, 150)
  }

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const droppedFiles = Array.from(e.dataTransfer.files)
    if (droppedFiles.length > 0) {
      simulateUpload(droppedFiles[0])
    }
  }, [])

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      simulateUpload(file)
    }
  }

  const removeFile = (id: string) => {
    setFiles(prev => prev.filter(f => f.id !== id))
    if (selectedFile === id) setSelectedFile(null)
  }

  return (
    <div className="space-y-6 lg:space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Link 
            href="/dashboard"
            className="w-10 h-10 rounded-lg bg-secondary/50 flex items-center justify-center hover:bg-secondary transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-muted-foreground" />
          </Link>
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Resume Upload</h1>
            <p className="text-muted-foreground text-sm mt-0.5">Upload and analyze your resumes with AI</p>
          </div>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20">
          <Sparkles className="w-3.5 h-3.5 text-primary" />
          <span className="text-xs font-medium text-primary">{files.length} Resume{files.length !== 1 ? "s" : ""}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upload Section */}
        <div className="lg:col-span-2 space-y-6">
          {/* Drop Zone */}
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={cn(
              "glass-card relative border-2 border-dashed rounded-xl p-8 sm:p-12 text-center transition-all duration-300 cursor-pointer group",
              isDragging
                ? "border-primary bg-primary/5 scale-[1.02]"
                : "border-border/50 hover:border-primary/50 hover:bg-secondary/30"
            )}
          >
            <input
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={handleFileInput}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
            <div className={cn(
              "w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6 transition-all duration-300",
              isDragging ? "scale-110 bg-primary/20" : "group-hover:scale-105"
            )}>
              <Upload className={cn(
                "w-8 h-8 transition-colors",
                isDragging ? "text-primary" : "text-muted-foreground group-hover:text-primary"
              )} />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              {isDragging ? "Drop your file here" : "Drag & drop your resume"}
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              or <span className="text-primary font-medium">browse files</span> from your computer
            </p>
            <p className="text-xs text-muted-foreground">
              Supports PDF, DOC, DOCX up to 10MB
            </p>
          </div>

          {/* Files List */}
          <div className="glass-card rounded-xl p-5 sm:p-6">
            <h2 className="text-lg font-semibold text-foreground mb-4">Your Resumes</h2>
            <div className="space-y-3">
              {files.map((file) => (
                <div
                  key={file.id}
                  onClick={() => setSelectedFile(file.id)}
                  className={cn(
                    "flex flex-col sm:flex-row sm:items-center gap-3 p-4 rounded-xl border transition-all duration-200 cursor-pointer group",
                    selectedFile === file.id
                      ? "border-primary/50 bg-primary/5"
                      : "border-border/30 bg-secondary/30 hover:border-primary/30 hover:bg-secondary/50"
                  )}
                >
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                    <FileText className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-foreground truncate">{file.name}</p>
                    <div className="flex flex-wrap items-center gap-2 mt-1">
                      <span className="text-xs text-muted-foreground">{file.size}</span>
                      <span className="text-xs text-muted-foreground">
                        {file.uploadDate.toLocaleDateString()}
                      </span>
                      {file.status === "complete" && file.atsScore && (
                        <span className={cn(
                          "text-xs font-medium px-2 py-0.5 rounded-full",
                          file.atsScore >= 80 ? "bg-green-500/10 text-green-400" :
                          file.atsScore >= 60 ? "bg-amber-500/10 text-amber-400" :
                          "bg-red-500/10 text-red-400"
                        )}>
                          ATS: {file.atsScore}%
                        </span>
                      )}
                    </div>
                    {(file.status === "uploading" || file.status === "analyzing") && (
                      <div className="mt-2">
                        <div className="flex items-center gap-2 mb-1">
                          <Loader2 className="w-3 h-3 text-primary animate-spin" />
                          <span className="text-xs text-primary">
                            {file.status === "uploading" ? "Uploading..." : "AI Analyzing..."}
                          </span>
                        </div>
                        <div className="h-1 bg-secondary rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary transition-all duration-200 rounded-full"
                            style={{ width: `${file.progress}%` }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    {file.status === "complete" && (
                      <>
                        <button className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors">
                          <Eye className="w-4 h-4 text-muted-foreground hover:text-foreground" />
                        </button>
                        <button className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors">
                          <Download className="w-4 h-4 text-muted-foreground hover:text-foreground" />
                        </button>
                      </>
                    )}
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        removeFile(file.id)
                      }}
                      className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-destructive/10 transition-colors group/delete"
                    >
                      <Trash2 className="w-4 h-4 text-muted-foreground group-hover/delete:text-destructive" />
                    </button>
                  </div>
                </div>
              ))}

              {files.length === 0 && (
                <div className="text-center py-8">
                  <FileText className="w-12 h-12 text-muted-foreground/50 mx-auto mb-3" />
                  <p className="text-muted-foreground">No resumes uploaded yet</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Tips Sidebar */}
        <div className="space-y-6">
          <div className="glass-card rounded-xl p-5 sm:p-6">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-primary" />
              <h2 className="font-semibold text-foreground">AI Resume Tips</h2>
            </div>
            <ul className="space-y-3">
              {tips.map((tip, idx) => (
                <li 
                  key={idx} 
                  className="flex items-start gap-3 text-sm text-muted-foreground group cursor-pointer hover:text-foreground transition-colors"
                >
                  <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-card rounded-xl p-5 sm:p-6 bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
            <AlertCircle className="w-8 h-8 text-primary mb-3" />
            <h3 className="font-semibold text-foreground mb-2">Pro Tip</h3>
            <p className="text-sm text-muted-foreground">
              Upload multiple versions of your resume to compare ATS scores and find the best performing one for each job application.
            </p>
            <Link 
              href="/dashboard/ats-score"
              className="inline-flex items-center gap-1 text-sm text-primary font-medium mt-4 hover:underline"
            >
              Check ATS Score
              <ArrowLeft className="w-3 h-3 rotate-180" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
