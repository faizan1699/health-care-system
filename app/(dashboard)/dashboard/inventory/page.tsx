"use client"

import { PageHeader } from "@/components/shared/page-header"
import { Button } from "@/components/ui/button"
import { DataTable } from "@/components/ui/data-table"
import { Badge } from "@/components/ui/badge"
import type { ColumnDef } from "@tanstack/react-table"
import { Plus } from "lucide-react"

interface InventoryRow {
  id: string
  name: string
  category: string
  quantity: number
  reorderLevel: number
  status: string
}

const data: InventoryRow[] = [
  { id: "1", name: "Surgical Gloves", category: "Supplies", quantity: 500, reorderLevel: 100, status: "in_stock" },
  { id: "2", name: "Syringes", category: "Supplies", quantity: 30, reorderLevel: 100, status: "low" },
  { id: "3", name: "Face Masks", category: "PPE", quantity: 0, reorderLevel: 200, status: "out_of_stock" },
]

const columns: ColumnDef<InventoryRow>[] = [
  { accessorKey: "name", header: "Name" },
  { accessorKey: "category", header: "Category" },
  { accessorKey: "quantity", header: "Quantity" },
  { accessorKey: "reorderLevel", header: "Reorder Level" },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const s = row.getValue("status") as string
      const v = s === "in_stock" ? "success" : s === "low" ? "warning" : "destructive"
      return <Badge variant={v}>{s.replace("_", " ")}</Badge>
    },
  },
]

export default function InventoryPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Inventory" description="Track medical supplies and equipment" actions={<Button><Plus className="mr-2 h-4 w-4" /> Add Item</Button>} />
      <DataTable columns={columns} data={data} searchKey="name" searchPlaceholder="Search inventory..." pageSize={10} totalCount={data.length} />
    </div>
  )
}
