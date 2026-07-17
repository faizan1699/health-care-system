"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { useAppSelector } from "@/store/hooks"
import {
  LayoutDashboard,
  Calendar,
  Users,
  Stethoscope,
  Pill,
  Receipt,
  Package,
  MessageSquare,
  FlaskConical,
  Building2,
  Settings,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import { toggleSidebar } from "@/store/slices/tenantSlice"
import { useAppDispatch } from "@/store/hooks"

const menuItems = [
  { label: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
  { label: "Appointments", icon: Calendar, href: "/dashboard/appointments" },
  { label: "Patients", icon: Users, href: "/dashboard/patients" },
  { label: "Doctors", icon: Stethoscope, href: "/dashboard/doctors" },
  { label: "Departments", icon: Building2, href: "/dashboard/departments" },
  { label: "Pharmacy", icon: Pill, href: "/dashboard/pharmacy" },
  { label: "Billing", icon: Receipt, href: "/dashboard/billing" },
  { label: "Inventory", icon: Package, href: "/dashboard/inventory" },
  { label: "Lab Reports", icon: FlaskConical, href: "/dashboard/lab" },
  { label: "Messages", icon: MessageSquare, href: "/dashboard/messages" },
  { label: "Reports", icon: Receipt, href: "/dashboard/reports" },
  { label: "Settings", icon: Settings, href: "/dashboard/settings" },
]

export function Sidebar() {
  const pathname = usePathname()
  const dispatch = useAppDispatch()
  const collapsed = useAppSelector((state) => state.tenant.sidebarCollapsed)

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 z-40 flex h-screen flex-col border-r bg-background transition-all duration-300",
        collapsed ? "w-16" : "w-64",
      )}
    >
      <div className={cn("flex h-14 items-center border-b px-4", collapsed && "justify-center")}>
        {!collapsed && (
          <Link href="/dashboard" className="text-lg font-bold">
            HealthCare Pro
          </Link>
        )}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => dispatch(toggleSidebar())}
          className={cn("ml-auto", collapsed && "ml-0")}
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </Button>
      </div>

      <ScrollArea className="flex-1 px-2 py-4">
        <nav className="flex flex-col gap-1">
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
                pathname === item.href || pathname.startsWith(item.href + "/")
                  ? "bg-accent text-accent-foreground"
                  : "text-muted-foreground",
                collapsed && "justify-center px-2",
              )}
            >
              <item.icon className="h-5 w-5 shrink-0" />
              {!collapsed && <span>{item.label}</span>}
            </Link>
          ))}
        </nav>
      </ScrollArea>
    </aside>
  )
}
