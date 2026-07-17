import { redirect } from "next/navigation"

export default function RootPage() {
  // In production, this would check the user's role from the session
  // and redirect to the appropriate dashboard
  redirect("/login")
}
