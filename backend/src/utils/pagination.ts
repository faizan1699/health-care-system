import type { PaginationParams, PaginatedResponse } from "../types"

export function getPaginationParams(query: Record<string, unknown>): PaginationParams {
  return {
    page: Math.max(1, parseInt(query.page as string) || 1),
    limit: Math.min(100, Math.max(1, parseInt(query.limit as string) || 10)),
    sort: (query.sort as string) || "createdAt",
    order: (query.order as "asc" | "desc") || "desc",
  }
}

export function paginatedResponse<T>(
  data: T[],
  total: number,
  params: PaginationParams,
): PaginatedResponse<T> {
  const totalPages = Math.ceil(total / params.limit)
  return {
    data,
    total,
    page: params.page,
    limit: params.limit,
    totalPages,
    hasNext: params.page < totalPages,
    hasPrev: params.page > 1,
  }
}
