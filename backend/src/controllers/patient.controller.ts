import { type Request, type Response, type NextFunction } from "express"
import { patientService } from "../services/patient.service"
import type { AuthenticatedRequest } from "../types"

export class PatientController {
  async create(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const data = { ...req.body, organizationId: req.user!.organizationId }
      const patient = await patientService.create(data)
      res.status(201).json({ success: true, data: patient })
    } catch (error) {
      next(error)
    }
  }

  async list(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const page = String(req.query.page || "1")
      const limit = String(req.query.limit || "10")
      const search = req.query.search ? String(req.query.search) : undefined
      const result = await patientService.findByOrganization(req.user!.organizationId, {
        page: parseInt(page) || 1,
        limit: parseInt(limit) || 10,
        search,
      })
      res.json({ success: true, ...result })
    } catch (error) {
      next(error)
    }
  }

  async getById(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const patient = await patientService.findById(req.params.id as string, req.user!.organizationId)
      res.json({ success: true, data: patient })
    } catch (error) {
      next(error)
    }
  }

  async delete(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      await patientService.softDelete(req.params.id as string, req.user!.organizationId)
      res.json({ success: true, message: "Patient deleted successfully" })
    } catch (error) {
      next(error)
    }
  }
}

export const patientController = new PatientController()
