import { type Response, type NextFunction } from "express"
import jwt from "jsonwebtoken"
import { config } from "../config"
import { logger } from "../config/logger"
import type { AuthenticatedRequest, JWTPayload } from "../types"

export function authenticate(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ success: false, error: "Authentication required" })
  }

  const token = authHeader.split(" ")[1]

  try {
    const decoded = jwt.verify(token, config.jwt.secret) as JWTPayload
    req.user = {
      id: decoded.userId,
      email: decoded.email,
      organizationId: decoded.organizationId,
      roleId: decoded.roleId,
      permissions: decoded.permissions,
    }
    next()
  } catch (error) {
    logger.error("Auth middleware error:", error)
    return res.status(401).json({ success: false, error: "Invalid or expired token" })
  }
}

export function authorize(...permissions: string[]) {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ success: false, error: "Authentication required" })
    }

    const hasPermission = permissions.some((perm) => req.user!.permissions.includes(perm))

    if (!hasPermission) {
      return res.status(403).json({ success: false, error: "Insufficient permissions" })
    }

    next()
  }
}
