import 'dotenv/config'
import app from './app.js'
import connectDatabase from './config/db.js'

const port = Number(process.env.PORT || 5000)

try {
  await connectDatabase()
  app.listen(port, () => {
    console.info(`CloudDesk API listening on port ${port}`)
  })
} catch (error) {
  console.error(`Failed to start CloudDesk API: ${error.message}`)
  process.exitCode = 1
}
