import express from "express"
import cors from "cors"
import helmet from "helmet"
import morgan from "morgan"
import { config } from "./config"
import routes from "./routes"
import { errorHandler, notFoundHandler } from "./middleware/errorHandler"

const app = express()

// Security middleware
app.use(helmet())
app.use(cors({
  origin: config.isDev ? "*" : process.env.FRONTEND_URL,
  credentials: true,
}))

// Parsing middleware
app.use(express.json({ limit: "10mb" }))
app.use(express.urlencoded({ extended: true }))

// Logging
if (config.isDev) {
  app.use(morgan("dev"))
}

// API routes
app.use("/api", routes)

// Error handling
app.use(notFoundHandler)
app.use(errorHandler)

export default app
