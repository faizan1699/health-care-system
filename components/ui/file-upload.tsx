"use client"

import * as React from "react"
import { Upload, X, File, Image as ImageIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "./button"

interface FileUploadProps {
  value?: string[]
  onChange: (urls: string[]) => void
  accept?: string
  maxFiles?: number
  maxSize?: number
  className?: string
}

export function FileUpload({
  value = [],
  onChange,
  accept = "image/*",
  maxFiles = 5,
  maxSize = 5 * 1024 * 1024,
  className,
}: FileUploadProps) {
  const [isDragging, setIsDragging] = React.useState(false)
  const inputRef = React.useRef<HTMLInputElement>(null)

  const handleFiles = (files: FileList) => {
    const remaining = maxFiles - value.length
    const validFiles = Array.from(files).slice(0, remaining)

    validFiles.forEach((file) => {
      if (file.size > maxSize) return
      const url = URL.createObjectURL(file)
      onChange([...value, url])
    })
  }

  const removeFile = (index: number) => {
    onChange(value.filter((_, i) => i !== index))
  }

  return (
    <div className={cn("space-y-2", className)}>
      <div
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true) }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => { e.preventDefault(); setIsDragging(false); handleFiles(e.dataTransfer.files) }}
        onClick={() => inputRef.current?.click()}
        className={cn(
          "flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed p-6 transition-colors",
          isDragging ? "border-primary bg-primary/5" : "border-muted-foreground/25 hover:border-muted-foreground/50",
        )}
      >
        <Upload className="mb-2 h-8 w-8 text-muted-foreground" />
        <p className="text-sm text-muted-foreground">
          <span className="font-medium text-foreground">Click to upload</span> or drag and drop
        </p>
        <p className="text-xs text-muted-foreground mt-1">
          Max {maxFiles} files, up to {maxSize / 1024 / 1024}MB each
        </p>
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple
          className="hidden"
          onChange={(e) => e.target.files && handleFiles(e.target.files)}
        />
      </div>

      {value.length > 0 && (
        <div className="grid grid-cols-4 gap-2">
          {value.map((url, i) => (
            <div key={i} className="group relative aspect-square rounded-md border bg-muted">
              {url.match(/^blob:/) || url.match(/\.(png|jpg|jpeg|gif|webp)/i) ? (
                <img src={url} alt="" className="h-full w-full rounded-md object-cover" />
              ) : (
                <div className="flex h-full items-center justify-center">
                  <File className="h-8 w-8 text-muted-foreground" />
                </div>
              )}
              <Button
                variant="destructive"
                size="icon"
                className="absolute -right-2 -top-2 h-5 w-5 opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={() => removeFile(i)}
              >
                <X className="h-3 w-3" />
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
