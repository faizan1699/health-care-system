import { Router } from "express"
import { authController } from "../controllers/auth.controller"
import { authenticate } from "../middleware/auth"
import { validate } from "../middleware/validate"
import { z } from "zod"

const router = Router()

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
})

const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  fullName: z.string().min(2),
  organizationId: z.string(),
  roleId: z.string(),
})

router.post("/login", validate(loginSchema), authController.login)
router.post("/register", validate(registerSchema), authController.register)
router.get("/me", authenticate, authController.me)

export default router
