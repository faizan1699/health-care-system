"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PageHeader } from "@/components/shared/page-header"
import { Calendar, Users, Stethoscope, DollarSign, TrendingUp, Activity } from "lucide-react"

const stats = [
  { label: "Total Appointments", value: "1,234", icon: Calendar, change: "+12%", color: "text-blue-600" },
  { label: "Total Patients", value: "5,678", icon: Users, change: "+8%", color: "text-green-600" },
  { label: "Active Doctors", value: "48", icon: Stethoscope, change: "+2", color: "text-purple-600" },
  { label: "Revenue Today", value: "$12,345", icon: DollarSign, change: "+15%", color: "text-emerald-600" },
]

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Dashboard" description="Welcome back! Here's what's happening today." />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.label}
              </CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground mt-1">
                <span className="text-green-600">{stat.change}</span> from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle className="text-lg">Appointment Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center h-48 text-muted-foreground">
              <div className="flex flex-col items-center gap-2">
                <Activity className="h-8 w-8" />
                <p className="text-sm">Chart will be rendered here</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-3">
          <CardHeader>
            <CardTitle className="text-lg">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                  <div className="flex-1 space-y-1">
                    <p className="text-sm">New appointment scheduled</p>
                    <p className="text-xs text-muted-foreground">{i} minute{i > 1 ? "s" : ""} ago</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
