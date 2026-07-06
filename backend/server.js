require('dotenv').config()
const express = require('express')
const cors = require('cors')
const contactRouter = require('./routes/contact')

const app = express()
const PORT = process.env.PORT || 5000

// ─── Middleware ──────────────────────────────────────────────────────────────
app.use(cors({
  origin: (origin, callback) => {
    // Allow any localhost origin (handles port 3000, 3001, 5173, etc.)
    if (!origin || /^http:\/\/localhost(:\d+)?$/.test(origin)) {
      return callback(null, true)
    }
    callback(new Error('Not allowed by CORS'))
  },
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type'],
}))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// ─── Routes ─────────────────────────────────────────────────────────────────
app.use('/api/contact', contactRouter)

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// 404 fallback
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' })
})

// Global error handler
app.use((err, req, res, next) => {
  console.error('[Server Error]', err)
  res.status(500).json({ success: false, message: 'Internal server error' })
})

// ─── Start ───────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`✅ Portfolio API running on http://localhost:${PORT}`)
})
