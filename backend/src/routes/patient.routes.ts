import { Router } from "express"
import { patientController } from "../controllers/patient.controller"
import { authenticate, authorize } from "../middleware/auth"
import { audit } from "../middleware/auditLog"

const router = Router()

router.use(authenticate)

router.get("/", authorize("patients:read"), patientController.list)
router.get("/:id", authorize("patients:read"), patientController.getById)
router.post("/", authorize("patients:create"), audit("CREATE", "patient"), patientController.create)
router.delete("/:id", authorize("patients:delete"), audit("DELETE", "patient"), patientController.delete)

export default router
