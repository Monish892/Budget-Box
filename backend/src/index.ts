import dotenv from 'dotenv'
dotenv.config()

import express from 'express'
import cors from 'cors'
import authRoutes from './routes/auth'
import budgetRoutes from './routes/budget'

const app = express()

app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
  res.send('BudgetBox backend running')
})

app.use('/auth', authRoutes)
app.use('/budget', budgetRoutes)

const PORT = process.env.PORT || 4000
app.listen(PORT, () => {
  console.log(`Backend listening on http://localhost:${PORT}`)
})
