"use client"
import { Badge } from "./badge"

interface ProductCardProps {
  id: string
  name: string
  price: number
  image?: string
  category?: string
  stock: number
  rating?: number
  status?: "active" | "inactive" | "draft"
  onEdit?: () => void
  onDelete?: () => void
}

export function ProductCard({
  id,
  name,
  price,
  image,
  category,
  stock,
  rating,
  status = "active",
  onEdit,
  onDelete,
}: ProductCardProps) {
  const statusColor = {
    active: "bg-green-100 text-green-800",
    inactive: "bg-gray-100 text-gray-800",
    draft: "bg-yellow-100 text-yellow-800",
  }

  return (
    <div className="bg-card rounded-lg border border-border p-4 hover:border-primary/50 smooth-transition">
      {image && (
        <div className="mb-4 w-full h-40 bg-muted rounded-lg overflow-hidden">
          <img src={image || "/placeholder.svg"} alt={name} className="w-full h-full object-cover" />
        </div>
      )}

      <div className="space-y-3">
        <div>
          <h3 className="font-semibold text-foreground truncate">{name}</h3>
          {category && <p className="text-sm text-muted-foreground">{category}</p>}
        </div>

        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-foreground">${price.toFixed(2)}</span>
          <Badge className={statusColor[status]}>{status}</Badge>
        </div>

        {rating && (
          <div className="flex items-center gap-1 text-sm">
            <span className="text-yellow-500">★</span>
            <span className="text-foreground">{rating.toFixed(1)}</span>
          </div>
        )}

        <div className="pt-3 border-t border-border">
          <p className="text-xs text-muted-foreground mb-3">{stock} in stock</p>
          <div className="flex gap-2">
            {onEdit && (
              <button
                onClick={onEdit}
                className="flex-1 px-3 py-2 bg-primary text-primary-foreground rounded text-sm font-medium hover:opacity-90 smooth-transition"
              >
                Edit
              </button>
            )}
            {onDelete && (
              <button
                onClick={onDelete}
                className="flex-1 px-3 py-2 bg-destructive/10 text-destructive rounded text-sm font-medium hover:bg-destructive/20 smooth-transition"
              >
                Delete
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
