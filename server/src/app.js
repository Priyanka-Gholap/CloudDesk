import cors from 'cors'
import express from 'express'
import healthRoutes from './routes/healthRoutes.js'
import errorHandler from './middleware/errorHandler.js'
import notFound from './middleware/notFound.js'

const app = express()
const allowedOrigins = (process.env.CORS_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean)

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true)
      }

      const error = new Error('Origin is not allowed by CORS')
      error.status = 403
      return callback(error)
    },
  }),
)
app.use(express.json({ limit: '1mb' }))

app.use('/api/health', healthRoutes)

app.use(notFound)
app.use(errorHandler)

export default app
