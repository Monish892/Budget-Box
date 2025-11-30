import { Budget } from './budgetTypes'

const BACKEND_URL =
  process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:4000'

export async function login(email: string, password: string) {
  const res = await fetch(`${BACKEND_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  })

  if (!res.ok) {
    throw new Error('Invalid credentials')
  }

  return res.json() as Promise<{ token: string; email: string }>
}

export async function syncBudget(
  token: string,
  email: string,
  budget: Budget
) {
  const res = await fetch(`${BACKEND_URL}/budget/sync`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      'x-user-email': email
    },
    body: JSON.stringify(budget)
  })

  if (!res.ok) throw new Error('Sync failed')
  return res.json()
}

export async function fetchLatestBudget(token: string, email: string) {
  const res = await fetch(`${BACKEND_URL}/budget/latest`, {
    headers: {
      Authorization: `Bearer ${token}`,
      'x-user-email': email
    }
  })

  if (!res.ok) throw new Error('Fetch latest failed')
  return res.json()
}
