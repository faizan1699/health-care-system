import { type Request, type Response, type NextFunction } from "express"
import { appointmentService } from "../services/appointment.service"
import type { AuthenticatedRequest } from "../types"

export class AppointmentController {
  async create(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const data = { ...req.body, organizationId: req.user!.organizationId, createdById: req.user!.id }
      const appointment = await appointmentService.create(data)
      res.status(201).json({ success: true, data: appointment })
    } catch (error) {
      next(error)
    }
  }

  async list(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const page = String(req.query.page || "1")
      const limit = String(req.query.limit || "10")
      const status = req.query.status ? String(req.query.status) : undefined
      const date = req.query.date ? String(req.query.date) : undefined
      const result = await appointmentService.findByOrganization(req.user!.organizationId, {
        page: parseInt(page) || 1,
        limit: parseInt(limit) || 10,
        status,
        date,
      })
      res.json({ success: true, ...result })
    } catch (error) {
      next(error)
    }
  }

  async updateStatus(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string
      const { status } = req.body
      const appointment = await appointmentService.updateStatus(id, req.user!.organizationId, status)
      res.json({ success: true, data: appointment })
    } catch (error) {
      next(error)
    }
  }
}

export const appointmentController = new AppointmentController()
