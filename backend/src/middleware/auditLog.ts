import { type Response, type NextFunction } from "express"
import { auditService } from "../services/audit.service"
import type { AuthenticatedRequest } from "../types"

export function audit(action: string, entity: string) {
  return async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    const originalJson = res.json.bind(res)

    res.json = function (body: any) {
      if (req.user && res.statusCode < 500) {
        const entityId = req.params.id || body?.data?.id || ""
        const changes = req.method !== "GET" ? { body: req.body, query: req.query } : undefined

        auditService.log({
          organizationId: req.user.organizationId,
          userId: req.user.id,
          action,
          entity,
          entityId,
          changes,
          ipAddress: req.ip || req.socket.remoteAddress,
          userAgent: req.headers["user-agent"],
        }).catch(() => {})
      }

      return originalJson(body)
    }

    next()
  }
}
