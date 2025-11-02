"use client"

import { useState } from "react"
import { MainLayout } from "@/components/layout/main-layout"
import { SectionHeader } from "@/components/ui/section-header"
import { DataTableHeader } from "@/components/ui/data-table-header"
import { FilterTabs } from "@/components/ui/filter-tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Package, Truck, Check, X, Eye } from "lucide-react"

const orders = [
  {
    id: "ORD-1234",
    customer: "Sarah Johnson",
    date: "Mar 20, 2024",
    total: 290.0,
    items: 3,
    status: "delivered" as const,
    items_detail: [
      { name: "Wireless Headphones", qty: 1, price: 129.99 },
      { name: "USB-C Cable", qty: 2, price: 19.99 },
    ],
  },
  {
    id: "ORD-1233",
    customer: "Mike Chen",
    date: "Mar 19, 2024",
    total: 145.0,
    items: 1,
    status: "shipped" as const,
    items_detail: [{ name: "Coffee Maker Pro", qty: 1, price: 89.99 }],
  },
  {
    id: "ORD-1232",
    customer: "Emily Davis",
    date: "Mar 18, 2024",
    total: 825.0,
    items: 5,
    status: "processing" as const,
    items_detail: [
      { name: "Smart Watch", qty: 2, price: 199.99 },
      { name: "Portable Speaker", qty: 3, price: 79.99 },
    ],
  },
  {
    id: "ORD-1231",
    customer: "Alex Kumar",
    date: "Mar 17, 2024",
    total: 420.0,
    items: 2,
    status: "pending" as const,
    items_detail: [{ name: "Yoga Mat Premium", qty: 2, price: 49.99 }],
  },
  {
    id: "ORD-1230",
    customer: "Lisa Wong",
    date: "Mar 16, 2024",
    total: 599.0,
    items: 4,
    status: "cancelled" as const,
    items_detail: [],
  },
]

const statusColor = {
  pending: "bg-yellow-100 text-yellow-800",
  processing: "bg-blue-100 text-blue-800",
  shipped: "bg-purple-100 text-purple-800",
  delivered: "bg-green-100 text-green-800",
  cancelled: "bg-red-100 text-red-800",
}

const statusIcon = {
  pending: Package,
  processing: Package,
  shipped: Truck,
  delivered: Check,
  cancelled: X,
}

export default function OrdersPage() {
  const [activeFilter, setActiveFilter] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedOrder, setSelectedOrder] = useState<(typeof orders)[0] | null>(null)

  const filteredOrders = orders.filter((order) => {
    const matchesFilter = activeFilter === "all" || order.status === activeFilter
    const matchesSearch =
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesFilter && matchesSearch
  })

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto">
        <SectionHeader title="Orders" description="Manage and track all customer orders" />

        <DataTableHeader
          searchPlaceholder="Search orders by ID or customer..."
          onSearch={setSearchTerm}
          showExport={true}
        />

        <FilterTabs
          tabs={[
            { label: "All", value: "all", count: orders.length },
            { label: "Pending", value: "pending", count: orders.filter((o) => o.status === "pending").length },
            { label: "Processing", value: "processing", count: orders.filter((o) => o.status === "processing").length },
            { label: "Shipped", value: "shipped", count: orders.filter((o) => o.status === "shipped").length },
            { label: "Delivered", value: "delivered", count: orders.filter((o) => o.status === "delivered").length },
          ]}
          activeTab={activeFilter}
          onTabChange={setActiveFilter}
        />

        <div className="bg-card rounded-lg border border-border overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="border-b border-border hover:bg-transparent">
                <TableHead>Order ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead className="hidden md:table-cell">Date</TableHead>
                <TableHead className="text-right">Items</TableHead>
                <TableHead className="text-right">Total</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="w-10"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredOrders.map((order) => {
                const StatusIcon = statusIcon[order.status]
                return (
                  <TableRow key={order.id} className="border-b border-border hover:bg-muted/50">
                    <TableCell className="font-medium text-foreground">{order.id}</TableCell>
                    <TableCell className="text-muted-foreground">{order.customer}</TableCell>
                    <TableCell className="hidden md:table-cell text-muted-foreground">{order.date}</TableCell>
                    <TableCell className="text-right text-muted-foreground">{order.items}</TableCell>
                    <TableCell className="text-right font-medium text-foreground">${order.total.toFixed(2)}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <StatusIcon size={16} />
                        <Badge className={statusColor[order.status]}>{order.status}</Badge>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <button
                        onClick={() => setSelectedOrder(order)}
                        className="p-1 hover:bg-muted rounded smooth-transition"
                      >
                        <Eye size={16} className="text-muted-foreground" />
                      </button>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </div>

        {/* Order Details Dialog */}
        {selectedOrder && (
          <Dialog open={!!selectedOrder} onOpenChange={() => setSelectedOrder(null)}>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Order Details</DialogTitle>
              </DialogHeader>
              <div className="space-y-6">
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">Order ID</p>
                  <p className="font-semibold text-foreground">{selectedOrder.id}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">Customer</p>
                    <p className="font-medium text-foreground">{selectedOrder.customer}</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">Date</p>
                    <p className="font-medium text-foreground">{selectedOrder.date}</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">Status</p>
                  <Badge className={statusColor[selectedOrder.status]}>
                    {selectedOrder.status.charAt(0).toUpperCase() + selectedOrder.status.slice(1)}
                  </Badge>
                </div>

                <div className="space-y-3 border-t border-border pt-4">
                  <p className="text-sm font-medium text-foreground">Items</p>
                  {selectedOrder.items_detail.map((item, idx) => (
                    <div key={idx} className="flex justify-between text-sm">
                      <div>
                        <p className="text-foreground">{item.name}</p>
                        <p className="text-muted-foreground">Qty: {item.qty}</p>
                      </div>
                      <p className="font-medium text-foreground">${(item.price * item.qty).toFixed(2)}</p>
                    </div>
                  ))}
                </div>

                <div className="border-t border-border pt-4 flex justify-between">
                  <p className="font-semibold text-foreground">Total</p>
                  <p className="font-bold text-lg text-foreground">${selectedOrder.total.toFixed(2)}</p>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-4">
                  <Button variant="outline" className="w-full bg-transparent" onClick={() => setSelectedOrder(null)}>
                    Close
                  </Button>
                  <Button className="w-full">Update Status</Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        )}
      </div>
    </MainLayout>
  )
}
