import { createServer } from "http"
import { Server } from "socket.io"
import app from "./app"
import { config } from "./config"
import { logger } from "./config/logger"
import { prisma } from "./config/prisma"

const httpServer = createServer(app)

// Socket.io for realtime messaging
const io = new Server(httpServer, {
  cors: {
    origin: config.isDev ? "*" : process.env.FRONTEND_URL,
    methods: ["GET", "POST"],
  },
})

io.use(async (socket, next) => {
  const token = socket.handshake.auth.token
  if (!token) {
    return next(new Error("Authentication required"))
  }
  try {
    const jwt = await import("jsonwebtoken")
    const decoded = jwt.default.verify(token, config.jwt.secret) as any
    ;(socket as any).user = decoded
    next()
  } catch {
    next(new Error("Invalid token"))
  }
})

io.on("connection", (socket) => {
  const user = (socket as any).user
  logger.info(`User connected: ${user?.userId}`)

  if (user) {
    socket.join(`org:${user.organizationId}`)
    socket.join(`user:${user.userId}`)
  }

  socket.on("join:conversation", (conversationId: string) => {
    socket.join(`conversation:${conversationId}`)
  })

  socket.on("send:message", (data: { conversationId: string; content: string }) => {
    io.to(`conversation:${data.conversationId}`).emit("new:message", {
      ...data,
      senderId: user?.userId,
      createdAt: new Date().toISOString(),
    })
  })

  socket.on("disconnect", () => {
    logger.info(`User disconnected: ${user?.userId}`)
  })
})

async function start() {
  try {
    await prisma.$connect()
    logger.info("Database connected")

    httpServer.listen(config.port, () => {
      logger.info(`Server running on port ${config.port}`)
      logger.info(`Environment: ${config.nodeEnv}`)
    })
  } catch (error) {
    logger.error("Failed to start server:", error)
    process.exit(1)
  }
}

start()

// Graceful shutdown
process.on("SIGTERM", async () => {
  logger.info("SIGTERM received. Shutting down gracefully...")
  httpServer.close()
  await prisma.$disconnect()
  process.exit(0)
})
