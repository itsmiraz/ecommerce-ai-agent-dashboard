import type { LucideIcon } from "lucide-react"

interface StatCardProps {
  label: string
  value: string | number
  change?: number
  icon?: LucideIcon
  trend?: "up" | "down" | "neutral"
}

export function StatCard({ label, value, change, icon: Icon, trend = "neutral" }: StatCardProps) {
  return (
    <div className="bg-card rounded-lg p-6 border border-border hover:border-primary/50 smooth-transition">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-muted-foreground mb-2">{label}</p>
          <p className="text-3xl font-bold text-foreground">{value}</p>
          {change !== undefined && (
            <p
              className={`text-xs mt-2 font-medium ${trend === "up" ? "text-green-600" : trend === "down" ? "text-red-600" : "text-muted-foreground"}`}
            >
              {trend === "up" ? "+" : ""}
              {change}% vs last period
            </p>
          )}
        </div>
        {Icon && <Icon size={24} className="text-primary" />}
      </div>
    </div>
  )
}
