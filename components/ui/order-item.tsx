"use client"

import { Badge } from "./badge"

interface OrderItemProps {
  id: string
  customer: string
  total: number
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled"
  date: string
  items: number
  onClick?: () => void
}

export function OrderItem({ id, customer, total, status, date, items, onClick }: OrderItemProps) {
  const statusColor = {
    pending: "bg-yellow-100 text-yellow-800",
    processing: "bg-blue-100 text-blue-800",
    shipped: "bg-purple-100 text-purple-800",
    delivered: "bg-green-100 text-green-800",
    cancelled: "bg-red-100 text-red-800",
  }

  return (
    <div
      onClick={onClick}
      className="bg-card rounded-lg border border-border p-4 hover:border-primary/50 smooth-transition cursor-pointer"
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <p className="font-semibold text-foreground">Order #{id}</p>
          <p className="text-sm text-muted-foreground">{customer}</p>
        </div>
        <Badge className={statusColor[status]}>{status}</Badge>
      </div>

      <div className="flex items-center justify-between text-sm">
        <div className="space-y-1">
          <p className="text-muted-foreground">{items} items</p>
          <p className="text-muted-foreground">{date}</p>
        </div>
        <p className="text-lg font-bold text-foreground">${total.toFixed(2)}</p>
      </div>
    </div>
  )
}
