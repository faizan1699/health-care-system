"use client"

import { useState } from "react"
import { PageHeader } from "@/components/shared/page-header"
import { Button } from "@/components/ui/button"
import { DataTable } from "@/components/ui/data-table"
import { Badge } from "@/components/ui/badge"
import type { ColumnDef } from "@tanstack/react-table"
import { Plus } from "lucide-react"

interface DoctorRow {
  id: string
  name: string
  specialization: string
  department: string
  phone: string
  patients: number
  status: string
}

const data: DoctorRow[] = [
  { id: "1", name: "Dr. Sarah Smith", specialization: "Cardiology", department: "Cardiology", phone: "(555) 111-2222", patients: 25, status: "active" },
  { id: "2", name: "Dr. Michael Brown", specialization: "Pediatrics", department: "Pediatrics", phone: "(555) 222-3333", patients: 18, status: "active" },
]

const columns: ColumnDef<DoctorRow>[] = [
  { accessorKey: "name", header: "Name" },
  { accessorKey: "specialization", header: "Specialization" },
  { accessorKey: "department", header: "Department" },
  { accessorKey: "phone", header: "Phone" },
  { accessorKey: "patients", header: "Patients" },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.getValue("status") as string
      return <Badge variant={status === "active" ? "success" : "secondary"}>{status}</Badge>
    },
  },
]

export default function DoctorsPage() {
  const [isLoading] = useState(false)

  return (
    <div className="space-y-6">
      <PageHeader
        title="Doctors"
        description="Manage doctor profiles"
        actions={
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Add Doctor
          </Button>
        }
      />

      <DataTable
        columns={columns}
        data={data}
        isLoading={isLoading}
        searchKey="name"
        searchPlaceholder="Search doctors..."
        pageSize={10}
        totalCount={data.length}
      />
    </div>
  )
}
