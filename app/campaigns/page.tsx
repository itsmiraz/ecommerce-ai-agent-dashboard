"use client"

import { useState } from "react"
import { MainLayout } from "@/components/layout/main-layout"
import { SectionHeader } from "@/components/ui/section-header"
import { DataTableHeader } from "@/components/ui/data-table-header"
import { FilterTabs } from "@/components/ui/filter-tabs"
import { Button } from "@/components/ui/button"
import { StatCard } from "@/components/ui/stat-card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts"
import { TrendingUp, Users, Mail, Target } from "lucide-react"

const campaignPerformance = [
  { name: "Spring Sale", recipients: 5000, opens: 1820, clicks: 342, conversions: 85 },
  { name: "Newsletter #42", recipients: 3200, opens: 1024, clicks: 156, conversions: 31 },
  { name: "New Product Launch", recipients: 7500, opens: 3210, clicks: 687, conversions: 156 },
  { name: "Holiday Special", recipients: 9000, opens: 3960, clicks: 825, conversions: 198 },
  { name: "Flash Deal", recipients: 4500, opens: 1620, clicks: 324, conversions: 72 },
]

const chartData = [
  { week: "Week 1", opens: 400, clicks: 240, conversions: 24 },
  { week: "Week 2", opens: 520, clicks: 340, conversions: 68 },
  { week: "Week 3", opens: 680, clicks: 520, conversions: 120 },
  { week: "Week 4", opens: 750, clicks: 640, conversions: 156 },
]

export default function CampaignsPage() {
  const [activeFilter, setActiveFilter] = useState("all")

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          title="Campaigns"
          description="Track and manage your marketing campaigns"
          action={<Button>Create Campaign</Button>}
        />

        {/* Campaign Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard label="Total Recipients" value="29,200" change={12.5} trend="up" icon={Users} />
          <StatCard label="Email Opens" value="10,614" change={8.3} trend="up" icon={Mail} />
          <StatCard label="Click Rate" value="18.2%" change={3.1} trend="up" icon={TrendingUp} />
          <StatCard label="Conversions" value="531" change={15.2} trend="up" icon={Target} />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-card rounded-lg p-6 border border-border">
            <h2 className="text-lg font-semibold text-foreground mb-6">Campaign Performance Trend</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="week" stroke="var(--color-muted-foreground)" />
                <YAxis stroke="var(--color-muted-foreground)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--color-card)",
                    border: "1px solid var(--color-border)",
                    borderRadius: "8px",
                  }}
                />
                <Line type="monotone" dataKey="opens" stroke="var(--color-primary)" strokeWidth={2} />
                <Line type="monotone" dataKey="clicks" stroke="var(--color-chart-2)" strokeWidth={2} />
                <Line type="monotone" dataKey="conversions" stroke="var(--color-chart-3)" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-card rounded-lg p-6 border border-border">
            <h2 className="text-lg font-semibold text-foreground mb-6">Opens vs Clicks</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={campaignPerformance.slice(0, 4)}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="name" stroke="var(--color-muted-foreground)" fontSize={12} />
                <YAxis stroke="var(--color-muted-foreground)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--color-card)",
                    border: "1px solid var(--color-border)",
                    borderRadius: "8px",
                  }}
                />
                <Bar dataKey="opens" fill="var(--color-primary)" />
                <Bar dataKey="clicks" fill="var(--color-chart-2)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <DataTableHeader searchPlaceholder="Search campaigns..." showExport={true} />

        <FilterTabs
          tabs={[
            { label: "All", value: "all", count: campaignPerformance.length },
            { label: "Active", value: "active", count: 2 },
            { label: "Completed", value: "completed", count: 3 },
          ]}
          activeTab={activeFilter}
          onTabChange={setActiveFilter}
        />

        <div className="bg-card rounded-lg border border-border p-6">
          <div className="space-y-4">
            {campaignPerformance.map((campaign, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-4 hover:bg-muted rounded-lg smooth-transition border border-transparent hover:border-border"
              >
                <div className="flex-1">
                  <p className="font-medium text-foreground">{campaign.name}</p>
                  <p className="text-sm text-muted-foreground">{campaign.recipients.toLocaleString()} recipients</p>
                </div>
                <div className="flex gap-8 text-right">
                  <div>
                    <p className="text-sm font-medium text-foreground">{campaign.opens}</p>
                    <p className="text-xs text-muted-foreground">Opens</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{campaign.clicks}</p>
                    <p className="text-xs text-muted-foreground">Clicks</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{campaign.conversions}</p>
                    <p className="text-xs text-muted-foreground">Conversions</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </MainLayout>
  )
}
