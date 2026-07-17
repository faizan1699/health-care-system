import { createSlice, type PayloadAction } from "@reduxjs/toolkit"
import type { Organization, Theme } from "@/types"

interface TenantState {
  organization: Organization | null
  theme: Theme
  sidebarCollapsed: boolean
}

const initialState: TenantState = {
  organization: null,
  theme: "system",
  sidebarCollapsed: false,
}

const tenantSlice = createSlice({
  name: "tenant",
  initialState,
  reducers: {
    setOrganization(state, action: PayloadAction<Organization | null>) {
      state.organization = action.payload
    },
    setTheme(state, action: PayloadAction<Theme>) {
      state.theme = action.payload
    },
    toggleSidebar(state) {
      state.sidebarCollapsed = !state.sidebarCollapsed
    },
    setSidebarCollapsed(state, action: PayloadAction<boolean>) {
      state.sidebarCollapsed = action.payload
    },
  },
})

export const { setOrganization, setTheme, toggleSidebar, setSidebarCollapsed } = tenantSlice.actions
export default tenantSlice.reducer
