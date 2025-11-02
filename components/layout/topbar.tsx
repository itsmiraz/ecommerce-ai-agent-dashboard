"use client"

import { Bell, Search, Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

export function Topbar() {
  const { theme, setTheme } = useTheme()

  return (
    <header className="fixed top-0 right-0 left-0 lg:left-64 h-16 bg-background border-b border-border flex items-center justify-between px-6 z-40">
      <div className="flex items-center gap-4 flex-1">
        <div className="hidden md:flex items-center gap-2 bg-muted rounded-lg px-4 py-2 max-w-md">
          <Search size={18} className="text-muted-foreground" />
          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent border-none outline-none text-sm w-full placeholder-muted-foreground"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="relative p-2 hover:bg-muted rounded-lg smooth-transition">
          <Bell size={20} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full" />
        </button>

        <button
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="p-2 hover:bg-muted rounded-lg smooth-transition"
        >
          {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        <div className="flex items-center gap-3 pl-4 border-l border-border">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-medium">Sarah Chen</p>
            <p className="text-xs text-muted-foreground">Admin</p>
          </div>
          <div className="w-8 h-8 bg-primary rounded-full" />
        </div>
      </div>
    </header>
  )
}
