"use client"

import { useState } from "react"
import { MainLayout } from "@/components/layout/main-layout"
import { SectionHeader } from "@/components/ui/section-header"
import { DataTableHeader } from "@/components/ui/data-table-header"
import { FilterTabs } from "@/components/ui/filter-tabs"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { MoreVertical } from "lucide-react"

const customers = [
  {
    id: 1,
    name: "Sarah Johnson",
    email: "sarah@example.com",
    phone: "+1 (555) 123-4567",
    city: "New York",
    status: "active",
    spent: "$2,450",
    orders: 12,
    joined: "Jan 15, 2024",
  },
  {
    id: 2,
    name: "Mike Chen",
    email: "mike@example.com",
    phone: "+1 (555) 234-5678",
    city: "San Francisco",
    status: "active",
    spent: "$1,890",
    orders: 8,
    joined: "Feb 3, 2024",
  },
  {
    id: 3,
    name: "Emily Davis",
    email: "emily@example.com",
    phone: "+1 (555) 345-6789",
    city: "Boston",
    status: "inactive",
    spent: "$3,120",
    orders: 15,
    joined: "Dec 10, 2023",
  },
  {
    id: 4,
    name: "Alex Kumar",
    email: "alex@example.com",
    phone: "+1 (555) 456-7890",
    city: "Seattle",
    status: "active",
    spent: "$890",
    orders: 3,
    joined: "Mar 22, 2024",
  },
  {
    id: 5,
    name: "Lisa Wong",
    email: "lisa@example.com",
    phone: "+1 (555) 567-8901",
    city: "Los Angeles",
    status: "active",
    spent: "$4,220",
    orders: 18,
    joined: "Nov 5, 2023",
  },
]

const statusColor = {
  active: "bg-green-100 text-green-800",
  inactive: "bg-gray-100 text-gray-800",
}

export default function CustomersPage() {
  const [activeFilter, setActiveFilter] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")

  const filteredCustomers = customers.filter((customer) => {
    const matchesFilter = activeFilter === "all" || customer.status === activeFilter
    const matchesSearch =
      customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesFilter && matchesSearch
  })

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          title="Customers"
          description="Manage and view all your customers"
          action={<Button>Add Customer</Button>}
        />

        <DataTableHeader
          searchPlaceholder="Search customers by name or email..."
          onSearch={setSearchTerm}
          showAdd={true}
        />

        <FilterTabs
          tabs={[
            { label: "All", value: "all", count: customers.length },
            { label: "Active", value: "active", count: customers.filter((c) => c.status === "active").length },
            { label: "Inactive", value: "inactive", count: customers.filter((c) => c.status === "inactive").length },
          ]}
          activeTab={activeFilter}
          onTabChange={setActiveFilter}
        />

        <div className="bg-card rounded-lg border border-border overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="border-b border-border hover:bg-transparent">
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead className="hidden md:table-cell">Location</TableHead>
                <TableHead className="text-right">Total Spent</TableHead>
                <TableHead className="text-right">Orders</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="w-10"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredCustomers.map((customer) => (
                <TableRow key={customer.id} className="border-b border-border hover:bg-muted/50">
                  <TableCell className="font-medium text-foreground">{customer.name}</TableCell>
                  <TableCell className="text-muted-foreground">{customer.email}</TableCell>
                  <TableCell className="hidden md:table-cell text-muted-foreground">{customer.city}</TableCell>
                  <TableCell className="text-right font-medium text-foreground">{customer.spent}</TableCell>
                  <TableCell className="text-right text-muted-foreground">{customer.orders}</TableCell>
                  <TableCell>
                    <Badge className={statusColor[customer.status as keyof typeof statusColor]}>
                      {customer.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <button className="p-1 hover:bg-muted rounded smooth-transition">
                      <MoreVertical size={16} className="text-muted-foreground" />
                    </button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </MainLayout>
  )
}
