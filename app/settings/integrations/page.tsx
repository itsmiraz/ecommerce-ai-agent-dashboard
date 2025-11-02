"use client"

import { useState } from "react"
import { MainLayout } from "@/components/layout/main-layout"
import { SectionHeader } from "@/components/ui/section-header"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertCircle, CheckCircle2, Plus, Settings, Trash2 } from "lucide-react"

const integrations = [
  {
    id: "stripe",
    name: "Stripe",
    description: "Accept payments securely",
    category: "Payments",
    status: "connected" as const,
    icon: "💳",
    features: ["Payment Processing", "Payouts", "Subscriptions"],
  },
  {
    id: "mailchimp",
    name: "Mailchimp",
    description: "Email marketing automation",
    category: "Marketing",
    status: "connected" as const,
    icon: "📧",
    features: ["Email Campaigns", "Segmentation", "Analytics"],
  },
  {
    id: "shopify",
    name: "Shopify",
    description: "Sync with Shopify store",
    category: "E-commerce",
    status: "available" as const,
    icon: "🛍️",
    features: ["Product Sync", "Order Management", "Analytics"],
  },
  {
    id: "zapier",
    name: "Zapier",
    description: "Automate workflows",
    category: "Automation",
    status: "available" as const,
    icon: "⚡",
    features: ["Workflow Automation", "App Integration", "Custom Actions"],
  },
  {
    id: "analytics",
    name: "Google Analytics",
    description: "Track visitor behavior",
    category: "Analytics",
    status: "connected" as const,
    icon: "📊",
    features: ["Traffic Analytics", "Conversion Tracking", "Reports"],
  },
  {
    id: "slack",
    name: "Slack",
    description: "Get notifications in Slack",
    category: "Communication",
    status: "available" as const,
    icon: "💬",
    features: ["Order Notifications", "Alert Messages", "Team Updates"],
  },
]

export default function IntegrationsPage() {
  const [enabledIntegrations, setEnabledIntegrations] = useState(
    integrations.filter((i) => i.status === "connected").map((i) => i.id),
  )

  const toggleIntegration = (id: string) => {
    setEnabledIntegrations((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]))
  }

  return (
    <MainLayout>
      <div className="max-w-6xl mx-auto">
        <SectionHeader title="Integrations" description="Connect your favorite tools and services" />

        <div className="space-y-6">
          {/* Connected Integrations */}
          <div>
            <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <CheckCircle2 size={20} className="text-green-600" />
              Connected
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {integrations
                .filter((i) => enabledIntegrations.includes(i.id))
                .map((integration) => (
                  <Card key={integration.id} className="border-green-200 bg-green-50/50">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <span className="text-3xl">{integration.icon}</span>
                          <div>
                            <CardTitle className="text-foreground">{integration.name}</CardTitle>
                            <CardDescription>{integration.description}</CardDescription>
                          </div>
                        </div>
                        <Badge className="bg-green-100 text-green-800">Connected</Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <p className="text-sm font-medium text-foreground">Features:</p>
                        <div className="flex flex-wrap gap-2">
                          {integration.features.map((feature, idx) => (
                            <Badge key={idx} variant="outline" className="text-xs">
                              {feature}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div className="flex gap-2 pt-4">
                        <Button variant="outline" size="sm" className="flex items-center gap-2 bg-transparent">
                          <Settings size={16} />
                          Settings
                        </Button>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => toggleIntegration(integration.id)}
                          className="flex items-center gap-2"
                        >
                          <Trash2 size={16} />
                          Disconnect
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </div>

          {/* Available Integrations */}
          <div>
            <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <AlertCircle size={20} className="text-blue-600" />
              Available
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {integrations
                .filter((i) => !enabledIntegrations.includes(i.id))
                .map((integration) => (
                  <Card key={integration.id} className="opacity-75 hover:opacity-100 smooth-transition">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <span className="text-3xl opacity-50">{integration.icon}</span>
                          <div>
                            <CardTitle className="text-foreground">{integration.name}</CardTitle>
                            <CardDescription>{integration.description}</CardDescription>
                          </div>
                        </div>
                        <Badge variant="outline">Available</Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <p className="text-sm font-medium text-foreground">Features:</p>
                        <div className="flex flex-wrap gap-2">
                          {integration.features.map((feature, idx) => (
                            <Badge key={idx} variant="outline" className="text-xs">
                              {feature}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div className="pt-4">
                        <Button
                          className="w-full flex items-center justify-center gap-2"
                          onClick={() => toggleIntegration(integration.id)}
                        >
                          <Plus size={16} />
                          Connect
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </div>

          {/* OAuth Applications */}
          <div className="pt-8 border-t border-border">
            <h2 className="text-lg font-semibold text-foreground mb-4">OAuth Applications</h2>
            <Card>
              <CardHeader>
                <CardTitle>Manage OAuth Apps</CardTitle>
                <CardDescription>Applications that have access to your account</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 hover:bg-muted rounded-lg smooth-transition">
                    <div>
                      <p className="font-medium text-foreground">Mobile App</p>
                      <p className="text-xs text-muted-foreground">Created Mar 15, 2024</p>
                    </div>
                    <Button variant="destructive" size="sm">
                      Revoke
                    </Button>
                  </div>
                  <div className="flex items-center justify-between p-3 hover:bg-muted rounded-lg smooth-transition">
                    <div>
                      <p className="font-medium text-foreground">Desktop Client</p>
                      <p className="text-xs text-muted-foreground">Created Feb 28, 2024</p>
                    </div>
                    <Button variant="destructive" size="sm">
                      Revoke
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}
