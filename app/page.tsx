"use client"

import { MainLayout } from "@/components/layout/main-layout"
import { StatCard } from "@/components/ui/stat-card"
import { OrderItem } from "@/components/ui/order-item"
import { Button } from "@/components/ui/button"
import { ShoppingCart, MessageSquare, Users, TrendingUp } from "lucide-react"
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const chartData = [
  { month: "Jan", revenue: 4000, orders: 24 },
  { month: "Feb", revenue: 3000, orders: 21 },
  { month: "Mar", revenue: 2000, orders: 29 },
  { month: "Apr", revenue: 2780, orders: 39 },
  { month: "May", revenue: 1890, orders: 48 },
  { month: "Jun", revenue: 2390, orders: 38 },
]

const recentOrders = [
  { id: "1234", customer: "Sarah Johnson", total: 290, status: "delivered" as const, date: "Today", items: 3 },
  { id: "1233", customer: "Mike Chen", total: 145, status: "shipped" as const, date: "Yesterday", items: 1 },
  { id: "1232", customer: "Emily Davis", total: 825, status: "processing" as const, date: "2 days ago", items: 5 },
  { id: "1231", customer: "Alex Kumar", total: 420, status: "pending" as const, date: "3 days ago", items: 2 },
]

const recentCustomers = [
  { id: 1, name: "Sarah Johnson", email: "sarah@example.com", spent: "$2,450", orders: 12 },
  { id: 2, name: "Mike Chen", email: "mike@example.com", spent: "$1,890", orders: 8 },
  { id: 3, name: "Emily Davis", email: "emily@example.com", spent: "$3,120", orders: 15 },
]

export default function DashboardPage() {
  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back! Here's your business overview.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard label="Total Revenue" value="$45,231" change={12.5} trend="up" icon={TrendingUp} />
          <StatCard label="Orders" value="1,429" change={5.2} trend="up" icon={ShoppingCart} />
          <StatCard label="Messages" value="2,548" change={-2.1} trend="down" icon={MessageSquare} />
          <StatCard label="Active Customers" value="892" change={8.1} trend="up" icon={Users} />
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Revenue Chart */}
          <div className="lg:col-span-2 bg-card rounded-lg p-6 border border-border">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-foreground">Revenue & Orders Trend</h2>
              <select className="px-3 py-1 text-sm border border-border rounded-lg bg-background text-foreground">
                <option>Last 30 days</option>
                <option>Last 60 days</option>
                <option>Last 90 days</option>
              </select>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="month" stroke="var(--color-muted-foreground)" />
                <YAxis stroke="var(--color-muted-foreground)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--color-card)",
                    border: `1px solid var(--color-border)`,
                    borderRadius: "8px",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="var(--color-primary)"
                  fillOpacity={1}
                  fill="url(#colorRevenue)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Quick Stats */}
          <div className="space-y-4">
            <div className="bg-card rounded-lg p-6 border border-border">
              <h3 className="font-semibold text-foreground mb-4">Quick Setup</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                  <span className="text-sm text-foreground">Store configured</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full" />
                  <span className="text-sm text-foreground">Payment methods pending</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-gray-300 rounded-full" />
                  <span className="text-sm text-foreground">Shipping setup</span>
                </div>
              </div>
            </div>

            <div className="bg-card rounded-lg p-6 border border-border">
              <h3 className="font-semibold text-foreground mb-4">AI Assistant</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Enable AI to get smart recommendations and automated customer support.
              </p>
              <Button className="w-full">Enable AI</Button>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Orders */}
          <div className="bg-card rounded-lg p-6 border border-border">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-foreground">Recent Orders</h2>
              <Button variant="outline" size="sm">
                View All
              </Button>
            </div>
            <div className="space-y-3">
              {recentOrders.map((order) => (
                <OrderItem key={order.id} {...order} />
              ))}
            </div>
          </div>

          {/* Top Customers */}
          <div className="bg-card rounded-lg p-6 border border-border">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-foreground">Top Customers</h2>
              <Button variant="outline" size="sm">
                View All
              </Button>
            </div>
            <div className="space-y-3">
              {recentCustomers.map((customer) => (
                <div
                  key={customer.id}
                  className="flex items-center justify-between p-3 hover:bg-muted rounded-lg smooth-transition"
                >
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">{customer.name}</p>
                    <p className="text-xs text-muted-foreground">{customer.email}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-foreground">{customer.spent}</p>
                    <p className="text-xs text-muted-foreground">{customer.orders} orders</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}
