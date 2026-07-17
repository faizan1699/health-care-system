import { type Request, type Response, type NextFunction } from "express"
import { type ZodSchema } from "zod"

export function validate(schema: ZodSchema) {
  return (req: Request, _res: Response, next: NextFunction) => {
    try {
      schema.parse(req.body)
      next()
    } catch (error) {
      next(error)
    }
  }
}
