'use client'

import { useBudgetStore } from '../store/budgetStore'
import { Budget } from '../lib/budgetTypes'

type FieldKey = keyof Budget

const fields: { key: FieldKey; label: string; placeholder: string }[] = [
  { key: 'income', label: 'Income', placeholder: 'Monthly income' },
  { key: 'monthlyBills', label: 'Monthly Bills', placeholder: 'Rent, EMI, utilities' },
  { key: 'food', label: 'Food', placeholder: 'Groceries + dining' },
  { key: 'transport', label: 'Transport', placeholder: 'Fuel, cab, commute' },
  { key: 'subscriptions', label: 'Subscriptions', placeholder: 'OTT, SaaS, apps' },
  { key: 'miscellaneous', label: 'Miscellaneous', placeholder: 'Others' }
]

export default function BudgetForm() {
  const { budget, setField } = useBudgetStore()

  const handleChange = (key: FieldKey, value: string) => {
    const num = Number(value || '0')
    setField(key, isNaN(num) ? 0 : num)
  }

  return (
    <div className="space-y-4 rounded-xl border border-slate-800 bg-slate-900/60 p-4">
      <h2 className="text-lg font-semibold">Monthly Budget</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {fields.map((f) => (
          <div key={f.key} className="space-y-1">
            <label className="block text-sm text-slate-300">{f.label}</label>
            <input
              type="number"
              inputMode="decimal"
              className="w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm outline-none focus:border-sky-500"
              placeholder={f.placeholder}
              value={budget[f.key] || ''}
              onChange={(e) => handleChange(f.key, e.target.value)}
            />
          </div>
        ))}
      </div>
      <p className="text-xs text-slate-500">
        Auto-saved locally on every keystroke. Works fully offline.
      </p>
    </div>
  )
}
