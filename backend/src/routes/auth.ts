import { Router } from 'express'

const router = Router()

router.post('/login', (req, res) => {
  const { email, password } = req.body

  if (
    email === process.env.DEMO_EMAIL &&
    password === process.env.DEMO_PASSWORD
  ) {
    // Return a fake token (we’ll just store this on frontend)
    return res.json({
      token: 'demo-token',
      email
    })
  }

  return res.status(401).json({ message: 'Invalid credentials' })
})

export default router
