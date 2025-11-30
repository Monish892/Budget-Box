import { Budget } from './budgetTypes'

export function calcTotalExpenses(b: Budget): number {
  return (
    b.monthlyBills +
    b.food +
    b.transport +
    b.subscriptions +
    b.miscellaneous
  )
}

export function calcBurnRate(b: Budget): number {
  if (!b.income) return 0
  return calcTotalExpenses(b) / b.income
}

export function calcSavings(b: Budget): number {
  return b.income - calcTotalExpenses(b)
}

// simple linear month-end prediction: assume expenses so far = full month
export function calcMonthEndPrediction(b: Budget): number {
  return calcSavings(b)
}

export function getAnomalies(b: Budget): string[] {
  const total = calcTotalExpenses(b)
  if (b.income <= 0) return []

  const rules: string[] = []

  if (b.food / b.income > 0.4) {
    rules.push('Food is more than 40% of your income — consider reducing it.')
  }
  if (b.subscriptions / b.income > 0.3) {
    rules.push(
      'Subscriptions are over 30% of your income — consider cancelling unused apps.'
    )
  }
  if (calcSavings(b) < 0) {
    rules.push('Your expenses exceed your income — savings are negative.')
  }

  return rules
}
