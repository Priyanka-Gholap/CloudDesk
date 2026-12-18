import mongoose from 'mongoose'

export default async function connectDatabase() {
  const mongoUri = process.env.MONGODB_URI

  if (!mongoUri) {
    throw new Error(
      'MONGODB_URI is not configured. Copy server/.env.example to server/.env and set the connection URI.',
    )
  }

  await mongoose.connect(mongoUri)
  console.info('Connected to MongoDB')
}
