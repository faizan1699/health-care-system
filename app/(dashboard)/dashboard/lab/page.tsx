"use client"

import { PageHeader } from "@/components/shared/page-header"
import { Button } from "@/components/ui/button"
import { DataTable } from "@/components/ui/data-table"
import { Badge } from "@/components/ui/badge"
import type { ColumnDef } from "@tanstack/react-table"
import { Plus } from "lucide-react"

interface LabRow {
  id: string
  patient: string
  test: string
  doctor: string
  status: string
  date: string
}

const data: LabRow[] = [
  { id: "1", patient: "John Doe", test: "Complete Blood Count", doctor: "Dr. Sarah Smith", status: "completed", date: "2026-07-17" },
  { id: "2", patient: "Jane Wilson", test: "Lipid Profile", doctor: "Dr. Michael Brown", status: "processing", date: "2026-07-18" },
]

const columns: ColumnDef<LabRow>[] = [
  { accessorKey: "patient", header: "Patient" },
  { accessorKey: "test", header: "Test Name" },
  { accessorKey: "doctor", header: "Doctor" },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const s = row.getValue("status") as string
      const v = s === "completed" ? "success" : s === "processing" ? "info" : "default"
      return <Badge variant={v}>{s.replace("_", " ")}</Badge>
    },
  },
  { accessorKey: "date", header: "Date" },
]

export default function LabPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Lab Reports" description="Manage laboratory test results" actions={<Button><Plus className="mr-2 h-4 w-4" /> New Test</Button>} />
      <DataTable columns={columns} data={data} searchKey="patient" searchPlaceholder="Search tests..." pageSize={10} totalCount={data.length} />
    </div>
  )
}
