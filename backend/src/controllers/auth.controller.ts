import { type Request, type Response, type NextFunction } from "express"
import { authService } from "../services/auth.service"

export class AuthController {
  async login(req: Request, res: Response, next: NextFunction) {
    try {
      const { email, password } = req.body
      const result = await authService.login(email, password)
      res.json({ success: true, data: result })
    } catch (error) {
      next(error)
    }
  }

  async register(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await authService.register(req.body)
      res.status(201).json({ success: true, data: result })
    } catch (error) {
      next(error)
    }
  }

  async me(req: Request, res: Response, next: NextFunction) {
    try {
      const user = (req as any).user
      res.json({ success: true, data: user })
    } catch (error) {
      next(error)
    }
  }
}

export const authController = new AuthController()
