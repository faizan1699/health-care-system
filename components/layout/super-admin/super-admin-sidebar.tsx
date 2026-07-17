"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { useAppSelector, useAppDispatch } from "@/store/hooks"
import { toggleSidebar } from "@/store/slices/tenantSlice"
import {
  LayoutDashboard,
  Building2,
  Users,
  Settings,
  ShieldAlert,
  CreditCard,
  ChevronLeft,
  ChevronRight,
  Globe,
} from "lucide-react"

const menuItems = [
  { label: "Dashboard", icon: LayoutDashboard, href: "/super-admin/dashboard" },
  { label: "Organizations", icon: Building2, href: "/super-admin/organizations" },
  { label: "All Users", icon: Users, href: "/super-admin/users" },
  { label: "Audit Logs", icon: ShieldAlert, href: "/super-admin/audit-logs" },
  { label: "Billing", icon: CreditCard, href: "/super-admin/billing" },
  { label: "System Settings", icon: Settings, href: "/super-admin/settings" },
]

export function SuperAdminSidebar() {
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
          <div className="flex items-center gap-2">
            <Globe className="h-5 w-5 text-destructive" />
            <Link href="/super-admin/dashboard" className="text-lg font-bold">
              Super Admin
            </Link>
          </div>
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

      {!collapsed && (
        <div className="border-t p-4">
          <Link
            href="/dashboard"
            className="flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            <Building2 className="h-3 w-3" />
            Switch to Organization
          </Link>
        </div>
      )}
    </aside>
  )
}
