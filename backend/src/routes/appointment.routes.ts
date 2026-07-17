import { Router } from "express"
import { appointmentController } from "../controllers/appointment.controller"
import { authenticate, authorize } from "../middleware/auth"
import { audit } from "../middleware/auditLog"

const router = Router()

router.use(authenticate)

router.get("/", authorize("appointments:read"), appointmentController.list)
router.post("/", authorize("appointments:create"), audit("CREATE", "appointment"), appointmentController.create)
router.patch("/:id/status", authorize("appointments:update"), audit("UPDATE_STATUS", "appointment"), appointmentController.updateStatus)

export default router
