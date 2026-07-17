"use client"

import { PageHeader } from "@/components/shared/page-header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Building2, Plus } from "lucide-react"

const departments = [
  { name: "Cardiology", doctors: 8, patients: 234 },
  { name: "Pediatrics", doctors: 6, patients: 189 },
  { name: "Orthopedics", doctors: 5, patients: 156 },
  { name: "Neurology", doctors: 4, patients: 98 },
  { name: "Dermatology", doctors: 3, patients: 145 },
  { name: "Ophthalmology", doctors: 4, patients: 112 },
]

export default function DepartmentsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Departments"
        description="Manage organization departments"
        actions={
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Add Department
          </Button>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {departments.map((dept) => (
          <Card key={dept.name}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-lg">{dept.name}</CardTitle>
              <Building2 className="h-5 w-5 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Doctors</p>
                  <p className="text-2xl font-bold">{dept.doctors}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Patients</p>
                  <p className="text-2xl font-bold">{dept.patients}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
