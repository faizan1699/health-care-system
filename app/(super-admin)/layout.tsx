import { SuperAdminLayout } from "@/components/layout/super-admin/super-admin-layout"

export default function Layout({ children }: { children: React.ReactNode }) {
  return <SuperAdminLayout>{children}</SuperAdminLayout>
}
