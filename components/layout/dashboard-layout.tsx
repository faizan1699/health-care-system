"use client"

import type { ReactNode } from "react"
import { Sidebar } from "./sidebar"
import { Navbar } from "./navbar"
import { useAppSelector } from "@/store/hooks"

interface DashboardLayoutProps {
  children: ReactNode
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const collapsed = useAppSelector((state) => state.tenant.sidebarCollapsed)

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main
        className={`flex-1 transition-all duration-300 ${collapsed ? "ml-16" : "ml-64"}`}
      >
        <Navbar />
        <div className="p-4 sm:p-6">{children}</div>
      </main>
    </div>
  )
}
