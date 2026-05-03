"use client"

import { useState, useCallback } from "react"
import { Upload, FileText, X, Check, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"

type UploadState = "idle" | "uploading" | "success" | "error"

export function ResumeUpload() {
  const [dragActive, setDragActive] = useState(false)
  const [uploadState, setUploadState] = useState<UploadState>("idle")
  const [fileName, setFileName] = useState<string | null>(null)

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0])
    }
  }, [])

  const handleFile = (file: File) => {
    setFileName(file.name)
    setUploadState("uploading")
    
    // Simulate upload
    setTimeout(() => {
      setUploadState("success")
    }, 2000)
  }

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0])
    }
  }

  const resetUpload = () => {
    setUploadState("idle")
    setFileName(null)
  }

  return (
    <div className="glass-card rounded-xl p-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Resume Upload</h3>
          <p className="text-sm text-muted-foreground">
            Upload your resume for AI analysis
          </p>
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
          <FileText className="h-5 w-5 text-primary" />
        </div>
      </div>

      {uploadState === "idle" ? (
        <div
          className={`relative cursor-pointer rounded-lg border-2 border-dashed p-8 text-center transition-all ${
            dragActive
              ? "border-primary bg-primary/5"
              : "border-border/50 hover:border-primary/50 hover:bg-secondary/30"
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <input
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={handleFileInput}
            className="absolute inset-0 cursor-pointer opacity-0"
          />
          <Upload className="mx-auto h-10 w-10 text-muted-foreground" />
          <p className="mt-3 text-sm font-medium">
            Drag and drop your resume here
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            PDF, DOC, or DOCX up to 10MB
          </p>
          <Button variant="outline" size="sm" className="mt-4">
            Browse Files
          </Button>
        </div>
      ) : (
        <div className="rounded-lg border border-border/50 bg-secondary/20 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                uploadState === "success" ? "bg-accent/20" : "bg-primary/20"
              }`}>
                {uploadState === "uploading" ? (
                  <Loader2 className="h-5 w-5 animate-spin text-primary" />
                ) : (
                  <Check className="h-5 w-5 text-accent" />
                )}
              </div>
              <div>
                <p className="text-sm font-medium">{fileName}</p>
                <p className="text-xs text-muted-foreground">
                  {uploadState === "uploading" ? "Analyzing..." : "Analysis complete"}
                </p>
              </div>
            </div>
            {uploadState === "success" && (
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={resetUpload}
              >
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>
          {uploadState === "uploading" && (
            <div className="mt-3">
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                <div className="h-full w-2/3 animate-pulse rounded-full bg-primary" />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
