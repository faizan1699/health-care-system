import { Router } from "express"
import authRoutes from "./auth.routes"
import appointmentRoutes from "./appointment.routes"
import patientRoutes from "./patient.routes"

const router = Router()

router.use("/auth", authRoutes)
router.use("/appointments", appointmentRoutes)
router.use("/patients", patientRoutes)

// Health check
router.get("/health", (_req, res) => {
  res.json({ success: true, message: "API is running", timestamp: new Date().toISOString() })
})

export default router
