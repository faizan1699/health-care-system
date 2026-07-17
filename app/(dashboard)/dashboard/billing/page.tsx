"use client"

import { PageHeader } from "@/components/shared/page-header"
import { Button } from "@/components/ui/button"
import { DataTable } from "@/components/ui/data-table"
import { Badge } from "@/components/ui/badge"
import type { ColumnDef } from "@tanstack/react-table"
import { Plus } from "lucide-react"

interface InvoiceRow {
  id: string
  invoice: string
  patient: string
  amount: number
  status: string
  date: string
}

const data: InvoiceRow[] = [
  { id: "1", invoice: "INV-001", patient: "John Doe", amount: 250, status: "paid", date: "2026-07-15" },
  { id: "2", invoice: "INV-002", patient: "Jane Wilson", amount: 180, status: "pending", date: "2026-07-16" },
]

const columns: ColumnDef<InvoiceRow>[] = [
  { accessorKey: "invoice", header: "Invoice #" },
  { accessorKey: "patient", header: "Patient" },
  {
    accessorKey: "amount",
    header: "Amount",
    cell: ({ row }) => `$${row.getValue<number>("amount").toFixed(2)}`,
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const s = row.getValue("status") as string
      return <Badge variant={s === "paid" ? "success" : "warning"}>{s}</Badge>
    },
  },
  { accessorKey: "date", header: "Date" },
]

export default function BillingPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Billing" description="Manage invoices and payments" actions={<Button><Plus className="mr-2 h-4 w-4" /> New Invoice</Button>} />
      <DataTable columns={columns} data={data} searchKey="patient" searchPlaceholder="Search invoices..." pageSize={10} totalCount={data.length} />
    </div>
  )
}
