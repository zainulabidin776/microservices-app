import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import authRoutes from './routes/auth.js'
import { initializeDatabase } from './config/database.js'
import { testEmailService } from './services/emailService.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 8080

app.use(cors({
  origin: process.env.CORS_ORIGIN || '*',
  credentials: true
}))

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use('/api/auth', authRoutes)

app.get('/health', (req, res) => {
  res.json({ status: 'Backend is running', timestamp: new Date() })
})

app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({ message: 'Internal server error' })
})

async function startServer() {
  try {
    console.log('\n' + '='.repeat(60))
    console.log('BACKEND STARTUP')
    console.log('='.repeat(60))
    
    // Initialize database
    await initializeDatabase()
    console.log('✅ Database connected')
    
    // Test email service
    await testEmailService()
    
    // Start server
    app.listen(PORT, () => {
      console.log(`✅ Backend running on port ${PORT}`)
      console.log('='.repeat(60) + '\n')
    })
  } catch (error) {
    console.error('Failed to start server:', error)
    process.exit(1)
  }
}

startServer()

export default app