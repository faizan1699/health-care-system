"use client"

import { useState } from "react"
import { PageHeader } from "@/components/shared/page-header"
import { DataTable } from "@/components/ui/data-table"
import { Badge } from "@/components/ui/badge"
import type { ColumnDef } from "@tanstack/react-table"

interface UserRow {
  id: string
  name: string
  email: string
  organization: string
  role: string
  status: string
  lastLogin: string
}

const data: UserRow[] = [
  { id: "1", name: "Dr. Sarah Smith", email: "sarah@cityhospital.com", organization: "City Hospital", role: "Admin", status: "active", lastLogin: "2026-07-18" },
  { id: "2", name: "John Doe", email: "john@cityhospital.com", organization: "City Hospital", role: "Doctor", status: "active", lastLogin: "2026-07-17" },
  { id: "3", name: "Admin User", email: "admin@greenvalley.com", organization: "Green Valley Clinic", role: "Admin", status: "active", lastLogin: "2026-07-18" },
  { id: "4", name: "Mike Johnson", email: "mike@medilab.com", organization: "MediLab Diagnostics", role: "Technician", status: "invited", lastLogin: "-" },
  { id: "5", name: "Sara Wilson", email: "sara@healthfirst.com", organization: "HealthFirst Center", role: "Doctor", status: "suspended", lastLogin: "2026-06-30" },
]

const columns: ColumnDef<UserRow>[] = [
  { accessorKey: "name", header: "Name" },
  { accessorKey: "email", header: "Email" },
  { accessorKey: "organization", header: "Organization" },
  { accessorKey: "role", header: "Role" },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const s = row.getValue("status") as string
      const v = s === "active" ? "success" : s === "invited" ? "info" : "destructive"
      return <Badge variant={v}>{s}</Badge>
    },
  },
  { accessorKey: "lastLogin", header: "Last Login" },
]

export default function SuperAdminUsersPage() {
  const [isLoading] = useState(false)

  return (
    <div className="space-y-6">
      <PageHeader
        title="All Users"
        description="View users across all organizations"
      />

      <DataTable
        columns={columns}
        data={data}
        isLoading={isLoading}
        searchKey="name"
        searchPlaceholder="Search users..."
        pageSize={10}
        totalCount={data.length}
      />
    </div>
  )
}
