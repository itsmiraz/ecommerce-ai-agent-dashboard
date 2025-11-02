"use client"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface InputWithLabelProps {
  id: string
  label: string
  type?: string
  placeholder?: string
  value: string
  onChange: (value: string) => void
  required?: boolean
  helperText?: string
}

export function InputWithLabel({
  id,
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  required = false,
  helperText,
}: InputWithLabelProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>
        {label}
        {required && <span className="text-destructive ml-1">*</span>}
      </Label>
      <Input id={id} type={type} placeholder={placeholder} value={value} onChange={(e) => onChange(e.target.value)} />
      {helperText && <p className="text-xs text-muted-foreground">{helperText}</p>}
    </div>
  )
}
