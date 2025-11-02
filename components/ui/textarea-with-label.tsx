"use client"

import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

interface TextareaWithLabelProps {
  id: string
  label: string
  placeholder?: string
  value: string
  onChange: (value: string) => void
  rows?: number
  maxRows?: number
  required?: boolean
  helperText?: string
}

export function TextareaWithLabel({
  id,
  label,
  placeholder,
  value,
  onChange,
  rows = 4,
  required = false,
  helperText,
}: TextareaWithLabelProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>
        {label}
        {required && <span className="text-destructive ml-1">*</span>}
      </Label>
      <Textarea
        id={id}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={rows}
        className="resize-none"
      />
      {helperText && <p className="text-xs text-muted-foreground">{helperText}</p>}
    </div>
  )
}
