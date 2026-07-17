import { createSlice, type PayloadAction } from "@reduxjs/toolkit"

interface UiState {
  globalLoading: boolean
  modals: Record<string, boolean>
  toasts: Toast[]
}

interface Toast {
  id: string
  type: "success" | "error" | "warning" | "info"
  title: string
  message?: string
}

const initialState: UiState = {
  globalLoading: false,
  modals: {},
  toasts: [],
}

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    setGlobalLoading(state, action: PayloadAction<boolean>) {
      state.globalLoading = action.payload
    },
    openModal(state, action: PayloadAction<string>) {
      state.modals[action.payload] = true
    },
    closeModal(state, action: PayloadAction<string>) {
      state.modals[action.payload] = false
    },
    addToast(state, action: PayloadAction<Omit<Toast, "id">>) {
      state.toasts.push({ ...action.payload, id: crypto.randomUUID() })
    },
    removeToast(state, action: PayloadAction<string>) {
      state.toasts = state.toasts.filter((t) => t.id !== action.payload)
    },
  },
})

export const { setGlobalLoading, openModal, closeModal, addToast, removeToast } = uiSlice.actions
export default uiSlice.reducer
