export interface Budget {
  income: number
  monthlyBills: number
  food: number
  transport: number
  subscriptions: number
  miscellaneous: number
}

export interface BudgetRow extends Budget {
  id: number
  user_email: string
  updated_at: Date
}
