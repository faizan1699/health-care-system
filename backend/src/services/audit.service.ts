import { prisma } from "../config/prisma"

interface AuditLogInput {
  organizationId: string
  userId: string
  action: string
  entity: string
  entityId: string
  changes?: Record<string, unknown> | null
  ipAddress?: string | null
  userAgent?: string | null
}

class AuditService {
  async log(input: AuditLogInput) {
    try {
      await prisma.auditLog.create({
        data: {
          organizationId: input.organizationId,
          userId: input.userId,
          action: input.action,
          entity: input.entity,
          entityId: input.entityId,
          changes: input.changes ? JSON.parse(JSON.stringify(input.changes)) : undefined,
          ipAddress: input.ipAddress || null,
          userAgent: input.userAgent || null,
        },
      })
    } catch (error) {
      console.error("Failed to create audit log:", error)
    }
  }

  async findByOrganization(organizationId: string, options: { page?: number; limit?: number; entity?: string }) {
    const page = options.page || 1
    const limit = options.limit || 50
    const skip = (page - 1) * limit

    const where = {
      organizationId,
      ...(options.entity ? { entity: options.entity } : {}),
    }

    const [data, total] = await Promise.all([
      prisma.auditLog.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: "desc" },
        include: {
          user: { select: { id: true, fullName: true, email: true } },
        },
      }),
      prisma.auditLog.count({ where }),
    ])

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    }
  }
}

export const auditService = new AuditService()
