"use client"

import { useState } from "react"
import { MainLayout } from "@/components/layout/main-layout"
import { SectionHeader } from "@/components/ui/section-header"
import { DataTableHeader } from "@/components/ui/data-table-header"
import { FilterTabs } from "@/components/ui/filter-tabs"
import { ProductCard } from "@/components/ui/product-card"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { LayoutGrid, List, Plus } from "lucide-react"

const products = [
  {
    id: "1",
    name: "Wireless Headphones",
    price: 129.99,
    image: "/wireless-headphones.png",
    category: "Electronics",
    stock: 45,
    rating: 4.5,
    status: "active" as const,
  },
  {
    id: "2",
    name: "Coffee Maker Pro",
    price: 89.99,
    image: "/modern-coffee-maker.png",
    category: "Appliances",
    stock: 23,
    rating: 4.2,
    status: "active" as const,
  },
  {
    id: "3",
    name: "Yoga Mat Premium",
    price: 49.99,
    image: "/rolled-yoga-mat.png",
    category: "Sports",
    stock: 0,
    rating: 4.8,
    status: "inactive" as const,
  },
  {
    id: "4",
    name: "Smart Watch",
    price: 199.99,
    image: "/modern-smartwatch.png",
    category: "Wearables",
    stock: 67,
    rating: 4.6,
    status: "active" as const,
  },
  {
    id: "5",
    name: "Portable Speaker",
    price: 79.99,
    image: "/portable-speaker.png",
    category: "Electronics",
    stock: 12,
    rating: 4.3,
    status: "active" as const,
  },
  {
    id: "6",
    name: "New Product",
    price: 0,
    category: "Uncategorized",
    stock: 0,
    status: "draft" as const,
  },
]

export default function ProductsPage() {
  const [activeFilter, setActiveFilter] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const filteredProducts = products.filter((product) => {
    const matchesFilter = activeFilter === "all" || product.status === activeFilter
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesFilter && matchesSearch
  })

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          title="Products"
          description="Manage your product inventory and listings"
          action={
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button className="flex items-center gap-2">
                  <Plus size={18} />
                  Add Product
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Create New Product</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="name">Product Name</Label>
                    <Input id="name" placeholder="Enter product name" className="mt-1" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="price">Price</Label>
                      <Input id="price" type="number" placeholder="0.00" className="mt-1" />
                    </div>
                    <div>
                      <Label htmlFor="stock">Stock</Label>
                      <Input id="stock" type="number" placeholder="0" className="mt-1" />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="category">Category</Label>
                    <Select>
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="electronics">Electronics</SelectItem>
                        <SelectItem value="appliances">Appliances</SelectItem>
                        <SelectItem value="sports">Sports</SelectItem>
                        <SelectItem value="wearables">Wearables</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="description">Description</Label>
                    <Textarea id="description" placeholder="Enter product description" className="mt-1" />
                  </div>
                  <div className="flex gap-3 pt-4">
                    <Button variant="outline" className="flex-1 bg-transparent" onClick={() => setIsDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button className="flex-1">Create Product</Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          }
        />

        <div className="flex items-center justify-between mb-6 gap-4">
          <DataTableHeader searchPlaceholder="Search products..." onSearch={setSearchTerm} showExport={true} />
          <div className="flex gap-2">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-2 rounded-lg smooth-transition ${
                viewMode === "grid" ? "bg-primary text-primary-foreground" : "hover:bg-muted text-muted-foreground"
              }`}
            >
              <LayoutGrid size={18} />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-2 rounded-lg smooth-transition ${
                viewMode === "list" ? "bg-primary text-primary-foreground" : "hover:bg-muted text-muted-foreground"
              }`}
            >
              <List size={18} />
            </button>
          </div>
        </div>

        <FilterTabs
          tabs={[
            { label: "All", value: "all", count: products.length },
            { label: "Active", value: "active", count: products.filter((p) => p.status === "active").length },
            { label: "Draft", value: "draft", count: products.filter((p) => p.status === "draft").length },
            { label: "Inactive", value: "inactive", count: products.filter((p) => p.status === "inactive").length },
          ]}
          activeTab={activeFilter}
          onTabChange={setActiveFilter}
        />

        {viewMode === "grid" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                {...product}
                onEdit={() => console.log("Edit:", product.id)}
                onDelete={() => console.log("Delete:", product.id)}
              />
            ))}
          </div>
        ) : (
          <div className="bg-card rounded-lg border border-border overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="border-b border-border bg-muted/50">
                  <tr>
                    <th className="px-6 py-3 text-left font-medium text-foreground">Product</th>
                    <th className="px-6 py-3 text-left font-medium text-foreground">Category</th>
                    <th className="px-6 py-3 text-right font-medium text-foreground">Price</th>
                    <th className="px-6 py-3 text-right font-medium text-foreground">Stock</th>
                    <th className="px-6 py-3 text-left font-medium text-foreground">Status</th>
                    <th className="px-6 py-3 w-12"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filteredProducts.map((product) => (
                    <tr key={product.id} className="hover:bg-muted/50 smooth-transition">
                      <td className="px-6 py-3 text-foreground font-medium">{product.name}</td>
                      <td className="px-6 py-3 text-muted-foreground">{product.category}</td>
                      <td className="px-6 py-3 text-right text-foreground font-medium">${product.price}</td>
                      <td className="px-6 py-3 text-right text-muted-foreground">{product.stock}</td>
                      <td className="px-6 py-3">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            product.status === "active"
                              ? "bg-green-100 text-green-800"
                              : product.status === "draft"
                                ? "bg-yellow-100 text-yellow-800"
                                : "bg-gray-100 text-gray-800"
                          }`}
                        >
                          {product.status}
                        </span>
                      </td>
                      <td className="px-6 py-3"></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  )
}
