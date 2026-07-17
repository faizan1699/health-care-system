import { type Response, type NextFunction } from "express"
import type { AuthenticatedRequest } from "../types"

export function enforceTenantIsolation(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  const tenantId = req.headers["x-tenant-id"] as string
  const userOrgId = req.user?.organizationId

  if (tenantId && userOrgId && tenantId !== userOrgId) {
    return res.status(403).json({
      success: false,
      error: "Cross-tenant access denied",
    })
  }

  next()
}

export function extractTenantId(req: AuthenticatedRequest, _res: Response, next: NextFunction) {
  const tenantId = req.headers["x-tenant-id"] as string
  ;(req as any).tenantId = tenantId || req.user?.organizationId
  next()
}
