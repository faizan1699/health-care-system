"use client"

import { PageHeader } from "@/components/shared/page-header"
import { Button } from "@/components/ui/button"
import { DataTable } from "@/components/ui/data-table"
import { Badge } from "@/components/ui/badge"
import type { ColumnDef } from "@tanstack/react-table"
import { Plus } from "lucide-react"

interface MedicineRow {
  id: string
  name: string
  category: string
  stock: number
  price: number
  expiry: string
}

const data: MedicineRow[] = [
  { id: "1", name: "Amoxicillin", category: "Antibiotic", stock: 500, price: 12.99, expiry: "2027-06-01" },
  { id: "2", name: "Ibuprofen", category: "Pain Relief", stock: 1200, price: 8.49, expiry: "2028-01-15" },
  { id: "3", name: "Atorvastatin", category: "Cardiovascular", stock: 300, price: 24.99, expiry: "2027-03-20" },
]

const columns: ColumnDef<MedicineRow>[] = [
  { accessorKey: "name", header: "Name" },
  { accessorKey: "category", header: "Category" },
  { accessorKey: "stock", header: "Stock" },
  {
    accessorKey: "price",
    header: "Price",
    cell: ({ row }) => `$${row.getValue<number>("price").toFixed(2)}`,
  },
  { accessorKey: "expiry", header: "Expiry" },
]

export default function PharmacyPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Pharmacy"
        description="Manage pharmacy inventory"
        actions={
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Add Medicine
          </Button>
        }
      />
      <DataTable columns={columns} data={data} searchKey="name" searchPlaceholder="Search medicines..." pageSize={10} totalCount={data.length} />
    </div>
  )
}
