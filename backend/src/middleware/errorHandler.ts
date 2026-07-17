import { type Request, type Response, type NextFunction } from "express"
import { logger } from "../config/logger"
import { ZodError } from "zod"

export class AppError extends Error {
  constructor(
    public statusCode: number,
    public message: string,
    public isOperational = true,
  ) {
    super(message)
    Object.setPrototypeOf(this, AppError.prototype)
  }
}

export function errorHandler(err: Error, _req: Request, res: Response, _next: NextFunction) {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      success: false,
      error: err.message,
    })
  }

  if (err instanceof ZodError) {
    return res.status(400).json({
      success: false,
      error: "Validation failed",
      details: err.errors.map((e) => ({
        field: e.path.join("."),
        message: e.message,
      })),
    })
  }

  logger.error("Unhandled error:", err)

  return res.status(500).json({
    success: false,
    error: "Internal server error",
  })
}

export function notFoundHandler(_req: Request, res: Response) {
  return res.status(404).json({
    success: false,
    error: "Resource not found",
  })
}
