"use client"

import { cn } from "@/lib/utils"

interface FilterTabsProps {
  tabs: { label: string; value: string; count?: number }[]
  activeTab: string
  onTabChange: (value: string) => void
}

export function FilterTabs({ tabs, activeTab, onTabChange }: FilterTabsProps) {
  return (
    <div className="flex gap-2 border-b border-border overflow-x-auto pb-4 mb-6">
      {tabs.map((tab) => (
        <button
          key={tab.value}
          onClick={() => onTabChange(tab.value)}
          className={cn(
            "px-4 py-2 text-sm font-medium whitespace-nowrap smooth-transition border-b-2 -mb-4",
            activeTab === tab.value
              ? "text-primary border-primary"
              : "text-muted-foreground border-transparent hover:text-foreground",
          )}
        >
          {tab.label}
          {tab.count !== undefined && <span className="ml-2 text-xs">({tab.count})</span>}
        </button>
      ))}
    </div>
  )
}
