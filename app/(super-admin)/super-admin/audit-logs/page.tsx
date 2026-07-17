"use client"

import { useState } from "react"
import { PageHeader } from "@/components/shared/page-header"
import { DataTable } from "@/components/ui/data-table"
import type { ColumnDef } from "@tanstack/react-table"

interface AuditRow {
  id: string
  user: string
  organization: string
  action: string
  entity: string
  timestamp: string
}

const data: AuditRow[] = [
  { id: "1", user: "Dr. Sarah Smith", organization: "City Hospital", action: "CREATE", entity: "Appointment", timestamp: "2026-07-18 09:32:15" },
  { id: "2", user: "Admin User", organization: "Green Valley Clinic", action: "UPDATE", entity: "Patient Record", timestamp: "2026-07-18 09:28:42" },
  { id: "3", user: "John Doe", organization: "City Hospital", action: "DELETE", entity: "Prescription", timestamp: "2026-07-18 09:15:03" },
  { id: "4", user: "Sara Wilson", organization: "HealthFirst Center", action: "LOGIN", entity: "Session", timestamp: "2026-07-18 08:55:21" },
  { id: "5", user: "Mike Johnson", organization: "MediLab Diagnostics", action: "CREATE", entity: "Lab Report", timestamp: "2026-07-18 08:30:00" },
]

const columns: ColumnDef<AuditRow>[] = [
  { accessorKey: "user", header: "User" },
  { accessorKey: "organization", header: "Organization" },
  {
    accessorKey: "action",
    header: "Action",
    cell: ({ row }) => {
      const a = row.getValue("action") as string
      const color = a === "CREATE" ? "text-green-600" : a === "UPDATE" ? "text-blue-600" : a === "DELETE" ? "text-red-600" : "text-muted-foreground"
      return <span className={`font-medium ${color}`}>{a}</span>
    },
  },
  { accessorKey: "entity", header: "Entity" },
  { accessorKey: "timestamp", header: "Timestamp" },
]

export default function AuditLogsPage() {
  const [isLoading] = useState(false)

  return (
    <div className="space-y-6">
      <PageHeader
        title="Audit Logs"
        description="System-wide audit trail across all organizations"
      />

      <DataTable
        columns={columns}
        data={data}
        isLoading={isLoading}
        searchKey="user"
        searchPlaceholder="Search audit logs..."
        pageSize={10}
        totalCount={data.length}
      />
    </div>
  )
}
