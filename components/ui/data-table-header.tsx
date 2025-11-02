"use client"

import { Input } from "./input"
import { Button } from "./button"
import { Search, Download, Plus } from "lucide-react"

interface DataTableHeaderProps {
  searchPlaceholder?: string
  onSearch?: (value: string) => void
  onExport?: () => void
  onAdd?: () => void
  showAdd?: boolean
  showExport?: boolean
}

export function DataTableHeader({
  searchPlaceholder = "Search...",
  onSearch,
  onExport,
  onAdd,
  showAdd = false,
  showExport = false,
}: DataTableHeaderProps) {
  return (
    <div className="flex items-center justify-between gap-4 mb-6">
      {onSearch && (
        <div className="flex-1 relative max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
          <Input placeholder={searchPlaceholder} onChange={(e) => onSearch(e.target.value)} className="pl-10" />
        </div>
      )}

      <div className="flex gap-2">
        {showExport && onExport && (
          <Button variant="outline" size="sm" onClick={onExport} className="flex items-center gap-2 bg-transparent">
            <Download size={16} />
            Export
          </Button>
        )}
        {showAdd && onAdd && (
          <Button size="sm" onClick={onAdd} className="flex items-center gap-2">
            <Plus size={16} />
            Add New
          </Button>
        )}
      </div>
    </div>
  )
}
