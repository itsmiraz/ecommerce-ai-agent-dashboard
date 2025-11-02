"use client"

import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"

interface ToggleSwitchProps {
  id: string
  label: string
  description?: string
  checked: boolean
  onCheckedChange: (checked: boolean) => void
  required?: boolean
}

export function ToggleSwitch({
  id,
  label,
  description,
  checked,
  onCheckedChange,
  required = false,
}: ToggleSwitchProps) {
  return (
    <div className="flex items-center justify-between py-4">
      <div className="space-y-1">
        <Label htmlFor={id} className="text-base font-medium">
          {label}
          {required && <span className="text-destructive ml-1">*</span>}
        </Label>
        {description && <p className="text-sm text-muted-foreground">{description}</p>}
      </div>
      <Switch id={id} checked={checked} onCheckedChange={onCheckedChange} />
    </div>
  )
}
