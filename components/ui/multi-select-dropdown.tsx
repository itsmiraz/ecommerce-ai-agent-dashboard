"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Checkbox } from "@/components/ui/checkbox"
import { ChevronDown } from "lucide-react"

interface Option {
  value: string
  label: string
}

interface MultiSelectDropdownProps {
  id: string
  label: string
  options: Option[]
  selected: string[]
  onSelectedChange: (selected: string[]) => void
  placeholder?: string
  required?: boolean
  helperText?: string
}

export function MultiSelectDropdown({
  id,
  label,
  options,
  selected,
  onSelectedChange,
  placeholder = "Select options...",
  required = false,
  helperText,
}: MultiSelectDropdownProps) {
  const [open, setOpen] = useState(false)

  const handleSelect = (value: string) => {
    if (selected.includes(value)) {
      onSelectedChange(selected.filter((item) => item !== value))
    } else {
      onSelectedChange([...selected, value])
    }
  }

  const selectedLabels = options.filter((opt) => selected.includes(opt.value)).map((opt) => opt.label)

  return (
    <div className="space-y-2">
      <Label htmlFor={id}>
        {label}
        {required && <span className="text-destructive ml-1">*</span>}
      </Label>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={open}
            className="w-full justify-between bg-transparent"
          >
            <span className="truncate">
              {selectedLabels.length > 0
                ? selectedLabels.slice(0, 2).join(", ") + (selectedLabels.length > 2 ? "..." : "")
                : placeholder}
            </span>
            <ChevronDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-full p-0">
          <div className="p-4 space-y-3 max-h-64 overflow-y-auto">
            {options.map((option) => (
              <div key={option.value} className="flex items-center space-x-2">
                <Checkbox
                  id={`${id}-${option.value}`}
                  checked={selected.includes(option.value)}
                  onCheckedChange={() => handleSelect(option.value)}
                />
                <Label htmlFor={`${id}-${option.value}`} className="text-sm font-normal cursor-pointer">
                  {option.label}
                </Label>
              </div>
            ))}
          </div>
        </PopoverContent>
      </Popover>
      {helperText && <p className="text-xs text-muted-foreground">{helperText}</p>}
    </div>
  )
}
