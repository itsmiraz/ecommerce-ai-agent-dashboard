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

const contentItems = [
  {
    id: 1,
    title: "Spring Collection Launch",
    type: "Blog Post",
    author: "Sarah",
    status: "published",
    views: 2430,
    created: "Mar 15, 2024",
    updated: "Mar 20, 2024",
  },
  {
    id: 2,
    title: "50% Off Sale - Limited Time",
    type: "Email Campaign",
    author: "Mike",
    status: "published",
    views: 5430,
    created: "Mar 18, 2024",
    updated: "Mar 20, 2024",
  },
  {
    id: 3,
    title: "New Product Features Guide",
    type: "Guide",
    author: "Emily",
    status: "draft",
    views: 0,
    created: "Mar 19, 2024",
    updated: "Mar 19, 2024",
  },
  {
    id: 4,
    title: "Customer Success Stories",
    type: "Case Study",
    author: "Alex",
    status: "published",
    views: 1820,
    created: "Mar 10, 2024",
    updated: "Mar 18, 2024",
  },
  {
    id: 5,
    title: "Summer Promo - Coming Soon",
    type: "Social Media",
    author: "Lisa",
    status: "scheduled",
    views: 0,
    created: "Mar 20, 2024",
    updated: "Mar 20, 2024",
  },
]

const statusColor = {
  published: "bg-green-100 text-green-800",
  draft: "bg-yellow-100 text-yellow-800",
  scheduled: "bg-blue-100 text-blue-800",
}

const typeColor = {
  "Blog Post": "bg-purple-100 text-purple-800",
  "Email Campaign": "bg-orange-100 text-orange-800",
  Guide: "bg-indigo-100 text-indigo-800",
  "Case Study": "bg-cyan-100 text-cyan-800",
  "Social Media": "bg-pink-100 text-pink-800",
}

export default function ContentPage() {
  const [activeFilter, setActiveFilter] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")

  const filteredContent = contentItems.filter((item) => {
    const matchesFilter = activeFilter === "all" || item.status === activeFilter
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesFilter && matchesSearch
  })

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          title="Content"
          description="Manage all your content and campaigns"
          action={<Button>Create Content</Button>}
        />

        <DataTableHeader
          searchPlaceholder="Search content by title..."
          onSearch={setSearchTerm}
          showExport={true}
          showAdd={true}
        />

        <FilterTabs
          tabs={[
            { label: "All", value: "all", count: contentItems.length },
            {
              label: "Published",
              value: "published",
              count: contentItems.filter((c) => c.status === "published").length,
            },
            { label: "Draft", value: "draft", count: contentItems.filter((c) => c.status === "draft").length },
            {
              label: "Scheduled",
              value: "scheduled",
              count: contentItems.filter((c) => c.status === "scheduled").length,
            },
          ]}
          activeTab={activeFilter}
          onTabChange={setActiveFilter}
        />

        <div className="bg-card rounded-lg border border-border overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="border-b border-border hover:bg-transparent">
                <TableHead>Title</TableHead>
                <TableHead>Type</TableHead>
                <TableHead className="hidden md:table-cell">Author</TableHead>
                <TableHead className="text-right">Views</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="hidden md:table-cell">Updated</TableHead>
                <TableHead className="w-10"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredContent.map((item) => (
                <TableRow key={item.id} className="border-b border-border hover:bg-muted/50">
                  <TableCell className="font-medium text-foreground">{item.title}</TableCell>
                  <TableCell>
                    <Badge className={typeColor[item.type as keyof typeof typeColor]}>{item.type}</Badge>
                  </TableCell>
                  <TableCell className="hidden md:table-cell text-muted-foreground">{item.author}</TableCell>
                  <TableCell className="text-right text-muted-foreground">{item.views}</TableCell>
                  <TableCell>
                    <Badge className={statusColor[item.status as keyof typeof statusColor]}>{item.status}</Badge>
                  </TableCell>
                  <TableCell className="hidden md:table-cell text-muted-foreground text-sm">{item.updated}</TableCell>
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
