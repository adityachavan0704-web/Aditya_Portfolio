const express = require('express')
const { body, validationResult } = require('express-validator')
const db = require('../db/connection')

const router = express.Router()

// ─── Validation rules ────────────────────────────────────────────────────────
const contactValidation = [
  body('name')
    .trim()
    .notEmpty().withMessage('Name is required')
    .isLength({ max: 100 }).withMessage('Name must be at most 100 characters'),

  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Must be a valid email address')
    .normalizeEmail()
    .isLength({ max: 150 }).withMessage('Email must be at most 150 characters'),

  body('phone')
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ max: 20 }).withMessage('Phone must be at most 20 characters'),

  body('message')
    .trim()
    .notEmpty().withMessage('Message is required')
    .isLength({ min: 10 }).withMessage('Message must be at least 10 characters')
    .isLength({ max: 5000 }).withMessage('Message must be at most 5000 characters'),
]

// ─── POST /api/contact ───────────────────────────────────────────────────────
router.post('/', contactValidation, async (req, res) => {
  // Check validation errors
  const errors = validationResult(req)
  if (!errors.isEmpty()) {
    return res.status(422).json({
      success: false,
      message: errors.array()[0].msg,
      errors: errors.array(),
    })
  }

  const { name, email, phone, message } = req.body

  try {
    const [result] = await db.execute(
      `INSERT INTO contacts (name, email, phone, message) VALUES (?, ?, ?, ?)`,
      [name, email, phone || null, message]
    )

    console.log(`📩 New contact from ${name} <${email}> | ID: ${result.insertId}`)

    return res.status(201).json({
      success: true,
      message: 'Message received! I will get back to you soon.',
      id: result.insertId,
    })
  } catch (err) {
    console.error('[Contact Route Error]', err)
    return res.status(500).json({
      success: false,
      message: 'Failed to save your message. Please try again.',
    })
  }
})

// ─── GET /api/contact (list all — for admin/testing) ─────────────────────────
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.execute(
      `SELECT id, name, email, phone, LEFT(message, 80) AS message_preview, created_at
       FROM contacts ORDER BY created_at DESC LIMIT 50`
    )
    return res.json({ success: true, count: rows.length, data: rows })
  } catch (err) {
    console.error('[Contact GET Error]', err)
    return res.status(500).json({ success: false, message: 'Failed to fetch messages.' })
  }
})

module.exports = router
