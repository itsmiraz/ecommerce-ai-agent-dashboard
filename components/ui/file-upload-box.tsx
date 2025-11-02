"use client"

import type React from "react"

import { useState } from "react"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Upload, File, X } from "lucide-react"

interface FileUploadBoxProps {
  id: string
  label: string
  description?: string
  onFilesSelect: (files: File[]) => void
  acceptedFormats?: string[]
  required?: boolean
}

export function FileUploadBox({
  id,
  label,
  description,
  onFilesSelect,
  acceptedFormats = ["pdf", "txt", "doc", "docx"],
  required = false,
}: FileUploadBoxProps) {
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([])
  const [isDragging, setIsDragging] = useState(false)

  const handleFiles = (files: FileList) => {
    const fileArray = Array.from(files)
    setUploadedFiles([...uploadedFiles, ...fileArray])
    onFilesSelect([...uploadedFiles, ...fileArray])
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    handleFiles(e.dataTransfer.files)
  }

  const removeFile = (index: number) => {
    const newFiles = uploadedFiles.filter((_, i) => i !== index)
    setUploadedFiles(newFiles)
    onFilesSelect(newFiles)
  }

  const acceptString = acceptedFormats.map((fmt) => `.${fmt}`).join(",")

  return (
    <div className="space-y-3">
      <Label htmlFor={id}>
        {label}
        {required && <span className="text-destructive ml-1">*</span>}
      </Label>

      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
          isDragging ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
        }`}
      >
        <Upload className="mx-auto mb-3 h-8 w-8 text-muted-foreground" />
        <p className="text-sm font-medium text-foreground mb-1">Drag and drop files here</p>
        <p className="text-xs text-muted-foreground mb-4">or</p>

        <label htmlFor={id} className="cursor-pointer">
          <Button variant="outline" size="sm" asChild>
            <span>Choose Files</span>
          </Button>
          <input
            id={id}
            type="file"
            multiple
            accept={acceptString}
            onChange={(e) => e.target.files && handleFiles(e.target.files)}
            className="hidden"
          />
        </label>

        {description && <p className="text-xs text-muted-foreground mt-3">{description}</p>}
      </div>

      {uploadedFiles.length > 0 && (
        <div className="space-y-2">
          <p className="text-sm font-medium text-foreground">Uploaded Files ({uploadedFiles.length})</p>
          <div className="space-y-2">
            {uploadedFiles.map((file, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div className="flex items-center gap-2">
                  <File className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-foreground truncate">{file.name}</span>
                </div>
                <button onClick={() => removeFile(index)} className="text-muted-foreground hover:text-foreground">
                  <X className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
