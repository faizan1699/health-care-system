"use client"

import type { ReactNode } from "react"
import { SuperAdminSidebar } from "./super-admin-sidebar"
import { SuperAdminNavbar } from "./super-admin-navbar"
import { useAppSelector } from "@/store/hooks"

interface SuperAdminLayoutProps {
  children: ReactNode
}

export function SuperAdminLayout({ children }: SuperAdminLayoutProps) {
  const collapsed = useAppSelector((state) => state.tenant.sidebarCollapsed)

  return (
    <div className="flex min-h-screen">
      <SuperAdminSidebar />
      <main className={`flex-1 transition-all duration-300 ${collapsed ? "ml-16" : "ml-64"}`}>
        <SuperAdminNavbar />
        <div className="p-4 sm:p-6">{children}</div>
      </main>
    </div>
  )
}
