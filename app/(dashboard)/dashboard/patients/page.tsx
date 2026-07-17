"use client"

import { useState } from "react"
import { PageHeader } from "@/components/shared/page-header"
import { Button } from "@/components/ui/button"
import { DataTable } from "@/components/ui/data-table"
import type { ColumnDef } from "@tanstack/react-table"
import { Plus } from "lucide-react"

interface PatientRow {
  id: string
  name: string
  phone: string
  email: string
  bloodGroup: string
  lastVisit: string
}

const data: PatientRow[] = [
  { id: "1", name: "John Doe", phone: "(555) 123-4567", email: "john@example.com", bloodGroup: "A+", lastVisit: "2026-07-15" },
  { id: "2", name: "Jane Wilson", phone: "(555) 234-5678", email: "jane@example.com", bloodGroup: "O-", lastVisit: "2026-07-14" },
]

const columns: ColumnDef<PatientRow>[] = [
  { accessorKey: "name", header: "Name" },
  { accessorKey: "phone", header: "Phone" },
  { accessorKey: "email", header: "Email" },
  { accessorKey: "bloodGroup", header: "Blood Group" },
  { accessorKey: "lastVisit", header: "Last Visit" },
]

export default function PatientsPage() {
  const [isLoading] = useState(false)

  return (
    <div className="space-y-6">
      <PageHeader
        title="Patients"
        description="Manage patient records"
        actions={
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Add Patient
          </Button>
        }
      />

      <DataTable
        columns={columns}
        data={data}
        isLoading={isLoading}
        searchKey="name"
        searchPlaceholder="Search patients..."
        pageSize={10}
        totalCount={data.length}
      />
    </div>
  )
}
