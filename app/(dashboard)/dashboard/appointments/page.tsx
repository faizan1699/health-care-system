"use client"

import { useState } from "react"
import { PageHeader } from "@/components/shared/page-header"
import { Button } from "@/components/ui/button"
import { DataTable } from "@/components/ui/data-table"
import { Badge } from "@/components/ui/badge"
import type { ColumnDef } from "@tanstack/react-table"
import { Plus } from "lucide-react"

interface AppointmentRow {
  id: string
  patient: string
  doctor: string
  date: string
  time: string
  status: string
  type: string
}

const data: AppointmentRow[] = [
  { id: "1", patient: "John Doe", doctor: "Dr. Sarah Smith", date: "2026-07-18", time: "09:00 AM", status: "confirmed", type: "In Person" },
  { id: "2", patient: "Jane Wilson", doctor: "Dr. Michael Brown", date: "2026-07-18", time: "10:30 AM", status: "scheduled", type: "Video" },
  { id: "3", patient: "Robert Johnson", doctor: "Dr. Sarah Smith", date: "2026-07-18", time: "11:00 AM", status: "in_progress", type: "In Person" },
  { id: "4", patient: "Emily Davis", doctor: "Dr. Michael Brown", date: "2026-07-18", time: "02:00 PM", status: "completed", type: "Phone" },
]

const columns: ColumnDef<AppointmentRow>[] = [
  { accessorKey: "patient", header: "Patient" },
  { accessorKey: "doctor", header: "Doctor" },
  { accessorKey: "date", header: "Date" },
  { accessorKey: "time", header: "Time" },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.getValue("status") as string
      const variant = status === "confirmed" ? "success" : status === "scheduled" ? "info" : status === "in_progress" ? "warning" : "default"
      return <Badge variant={variant}>{status}</Badge>
    },
  },
  { accessorKey: "type", header: "Type" },
]

export default function AppointmentsPage() {
  const [isLoading] = useState(false)

  return (
    <div className="space-y-6">
      <PageHeader
        title="Appointments"
        description="Manage patient appointments"
        actions={
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            New Appointment
          </Button>
        }
      />

      <DataTable
        columns={columns}
        data={data}
        isLoading={isLoading}
        searchKey="patient"
        searchPlaceholder="Search patients..."
        pageSize={10}
        totalCount={data.length}
      />
    </div>
  )
}
