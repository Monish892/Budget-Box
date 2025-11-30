import { Router } from 'express'
import { pool } from '../db'
import { Budget, BudgetRow } from '../types/budget'

const router = Router()

// Middleware: simple token/email check (demo)
router.use((req, res, next) => {
  const authHeader = req.headers.authorization
  if (!authHeader) return res.status(401).json({ message: 'No auth header' })

  const [, token] = authHeader.split(' ')
  if (token !== 'demo-token') {
    return res.status(401).json({ message: 'Invalid token' })
  }

  // Email is sent in header for simplicity
  const userEmail = req.headers['x-user-email']
  if (!userEmail || typeof userEmail !== 'string') {
    return res.status(400).json({ message: 'Missing x-user-email header' })
  }

  ;(req as any).userEmail = userEmail
  next()
})

// POST /budget/sync
router.post('/sync', async (req, res) => {
  const userEmail = (req as any).userEmail as string
  const budget = req.body as Budget

  try {
    const result = await pool.query<BudgetRow>(
      `
      INSERT INTO budgets (
        user_email, income, monthly_bills, food, transport, subscriptions, miscellaneous, updated_at
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,NOW())
      RETURNING *
      `,
      [
        userEmail,
        budget.income,
        budget.monthlyBills,
        budget.food,
        budget.transport,
        budget.subscriptions,
        budget.miscellaneous
      ]
    )

    const row = result.rows[0]
    return res.json({
      success: true,
      timestamp: row.updated_at,
      budget: row
    })
  } catch (err) {
    console.error(err)
    return res.status(500).json({ message: 'Database error' })
  }
})

// GET /budget/latest
router.get('/latest', async (req, res) => {
  const userEmail = (req as any).userEmail as string

  try {
    const result = await pool.query<BudgetRow>(
      `
      SELECT * FROM budgets
      WHERE user_email = $1
      ORDER BY updated_at DESC
      LIMIT 1
      `,
      [userEmail]
    )

    if (result.rows.length === 0) {
      return res.json({ budget: null })
    }

    return res.json({ budget: result.rows[0] })
  } catch (err) {
    console.error(err)
    return res.status(500).json({ message: 'Database error' })
  }
})

export default router
