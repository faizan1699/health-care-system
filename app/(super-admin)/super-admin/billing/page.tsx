"use client"

import { PageHeader } from "@/components/shared/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DataTable } from "@/components/ui/data-table"
import { Badge } from "@/components/ui/badge"
import type { ColumnDef } from "@tanstack/react-table"
import { DollarSign, CreditCard, TrendingUp, Users } from "lucide-react"

interface SubscriptionRow {
  id: string
  organization: string
  plan: string
  amount: number
  status: string
  nextBilling: string
}

const data: SubscriptionRow[] = [
  { id: "1", organization: "City Hospital", plan: "Enterprise", amount: 2999, status: "active", nextBilling: "2026-08-15" },
  { id: "2", organization: "Green Valley Clinic", plan: "Professional", amount: 999, status: "active", nextBilling: "2026-08-20" },
  { id: "3", organization: "MediLab Diagnostics", plan: "Starter", amount: 199, status: "trial", nextBilling: "2026-07-25" },
  { id: "4", organization: "HealthFirst Center", plan: "Professional", amount: 999, status: "past_due", nextBilling: "2026-08-01" },
]

const columns: ColumnDef<SubscriptionRow>[] = [
  { accessorKey: "organization", header: "Organization" },
  { accessorKey: "plan", header: "Plan" },
  {
    accessorKey: "amount",
    header: "Amount",
    cell: ({ row }) => `$${row.getValue<number>("amount").toLocaleString()}/mo`,
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const s = row.getValue("status") as string
      const v = s === "active" ? "success" : s === "trial" ? "info" : "destructive"
      return <Badge variant={v}>{s.replace("_", " ")}</Badge>
    },
  },
  { accessorKey: "nextBilling", header: "Next Billing" },
]

const metrics = [
  { label: "Monthly Recurring Revenue", value: "$48,250", icon: DollarSign, change: "+12%", color: "text-green-600" },
  { label: "Active Subscriptions", value: "22", icon: CreditCard, change: "+2", color: "text-blue-600" },
  { label: "Trial Conversions", value: "68%", icon: TrendingUp, change: "+5%", color: "text-purple-600" },
  { label: "Total Customers", value: "24", icon: Users, change: "+3", color: "text-emerald-600" },
]

export default function BillingPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Billing & Subscriptions" description="Manage platform subscriptions and revenue" />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {metrics.map((m) => (
          <Card key={m.label}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{m.label}</CardTitle>
              <m.icon className={`h-4 w-4 ${m.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{m.value}</div>
              <p className="text-xs text-muted-foreground mt-1">{m.change} from last month</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Subscriptions</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable columns={columns} data={data} searchKey="organization" searchPlaceholder="Search subscriptions..." pageSize={10} totalCount={data.length} />
        </CardContent>
      </Card>
    </div>
  )
}
