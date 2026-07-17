import { Request } from "express"

export interface AuthenticatedRequest extends Request {
  user?: {
    id: string
    email: string
    organizationId: string
    roleId: string
    permissions: string[]
  }
  tenantId?: string
}

export interface PaginationParams {
  page: number
  limit: number
  sort?: string
  order?: "asc" | "desc"
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
  totalPages: number
  hasNext: boolean
  hasPrev: boolean
}

export interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface JWTPayload {
  userId: string
  email: string
  organizationId: string
  roleId: string
  permissions: string[]
}
