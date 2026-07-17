"use client"

import { useState } from "react"
import { PageHeader } from "@/components/shared/page-header"
import { Button } from "@/components/ui/button"
import { DataTable } from "@/components/ui/data-table"
import { Badge } from "@/components/ui/badge"
import type { ColumnDef } from "@tanstack/react-table"
import { Plus, Download } from "lucide-react"

interface OrganizationRow {
  id: string
  name: string
  slug: string
  plan: string
  users: number
  status: string
  created: string
}

const data: OrganizationRow[] = [
  { id: "1", name: "City Hospital", slug: "city-hospital", plan: "Enterprise", users: 234, status: "active", created: "2025-01-15" },
  { id: "2", name: "Green Valley Clinic", slug: "green-valley", plan: "Professional", users: 45, status: "active", created: "2025-03-20" },
  { id: "3", name: "MediLab Diagnostics", slug: "medilab", plan: "Starter", users: 12, status: "trial", created: "2026-06-01" },
  { id: "4", name: "Sunrise Pharmacy", slug: "sunrise-pharma", plan: "Starter", users: 8, status: "active", created: "2025-11-10" },
  { id: "5", name: "HealthFirst Center", slug: "healthfirst", plan: "Professional", users: 67, status: "suspended", created: "2025-05-05" },
  { id: "6", name: "Pediatric Partners", slug: "pediatric-partners", plan: "Enterprise", users: 156, status: "active", created: "2024-09-01" },
]

const columns: ColumnDef<OrganizationRow>[] = [
  { accessorKey: "name", header: "Organization" },
  { accessorKey: "slug", header: "Slug" },
  { accessorKey: "plan", header: "Plan" },
  { accessorKey: "users", header: "Users" },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const s = row.getValue("status") as string
      const v = s === "active" ? "success" : s === "trial" ? "warning" : "destructive"
      return <Badge variant={v}>{s}</Badge>
    },
  },
  { accessorKey: "created", header: "Created" },
]

export default function OrganizationsPage() {
  const [isLoading] = useState(false)

  return (
    <div className="space-y-6">
      <PageHeader
        title="Organizations"
        description="Manage all tenant organizations"
        actions={
          <div className="flex gap-2">
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              New Organization
            </Button>
          </div>
        }
      />

      <DataTable
        columns={columns}
        data={data}
        isLoading={isLoading}
        searchKey="name"
        searchPlaceholder="Search organizations..."
        pageSize={10}
        totalCount={data.length}
      />
    </div>
  )
}
