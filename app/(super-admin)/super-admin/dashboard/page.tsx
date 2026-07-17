"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PageHeader } from "@/components/shared/page-header"
import { Building2, Users, Activity, DollarSign, TrendingUp, AlertTriangle } from "lucide-react"

const stats = [
  { label: "Total Organizations", value: "24", icon: Building2, change: "+3 this month", color: "text-blue-600" },
  { label: "Total Users", value: "12,458", icon: Users, change: "+12%", color: "text-green-600" },
  { label: "Active Appointments", value: "3,421", icon: Activity, change: "+8%", color: "text-purple-600" },
  { label: "MRR", value: "$48,250", icon: DollarSign, change: "+15%", color: "text-emerald-600" },
]

const recentOrganizations = [
  { name: "City Hospital", users: 234, status: "active", plan: "Enterprise" },
  { name: "Green Valley Clinic", users: 45, status: "active", plan: "Professional" },
  { name: "MediLab Diagnostics", users: 12, status: "trial", plan: "Starter" },
  { name: "Sunrise Pharmacy", users: 8, status: "active", plan: "Starter" },
  { name: "HealthFirst Center", users: 67, status: "suspended", plan: "Professional" },
]

export default function SuperAdminDashboard() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Super Admin Dashboard"
        description="System-wide overview and management"
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.label}</CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground mt-1">{stat.change}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">System Health</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-green-500" />
                <span className="text-sm">Server Status</span>
              </div>
              <span className="text-sm font-medium text-green-600">Operational</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-green-500" />
                <span className="text-sm">Database</span>
              </div>
              <span className="text-sm font-medium text-green-600">Connected</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-yellow-500" />
                <span className="text-sm">Storage</span>
              </div>
              <span className="text-sm font-medium text-yellow-600">78% Used</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-green-500" />
                <span className="text-sm">API Response</span>
              </div>
              <span className="text-sm font-medium text-green-600">45ms avg</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Recent Organizations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentOrganizations.map((org) => (
                <div key={org.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`h-2 w-2 rounded-full ${org.status === "active" ? "bg-green-500" : org.status === "trial" ? "bg-yellow-500" : "bg-red-500"}`} />
                    <div>
                      <p className="text-sm font-medium">{org.name}</p>
                      <p className="text-xs text-muted-foreground">{org.users} users · {org.plan}</p>
                    </div>
                  </div>
                  <span className={`text-xs font-medium capitalize ${org.status === "active" ? "text-green-600" : org.status === "trial" ? "text-yellow-600" : "text-red-600"}`}>
                    {org.status}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
