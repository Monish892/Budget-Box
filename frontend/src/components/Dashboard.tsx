'use client'

import { useEffect } from 'react'
import { useBudgetStore } from '../store/budgetStore'
import {
  calcBurnRate,
  calcSavings,
  calcMonthEndPrediction,
  calcTotalExpenses,
  getAnomalies
} from '../lib/rules'
import { Pie } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js'

ChartJS.register(ArcElement, Tooltip, Legend)

export default function Dashboard() {
  const { budget } = useBudgetStore()

  const burnRate = calcBurnRate(budget)
  const savings = calcSavings(budget)
  const prediction = calcMonthEndPrediction(budget)
  const totalExpenses = calcTotalExpenses(budget)
  const anomalies = getAnomalies(budget)

  const pieData = {
    labels: ['Bills', 'Food', 'Transport', 'Subscriptions', 'Misc'],
    datasets: [
      {
        label: 'Expenses',
        data: [
          budget.monthlyBills,
          budget.food,
          budget.transport,
          budget.subscriptions,
          budget.miscellaneous
        ]
      }
    ]
  }

  const pieOptions = {
    plugins: {
      legend: {
        position: 'bottom' as const
      }
    }
  }

  useEffect(() => {
    // Just to ensure ChartJS is loaded on client
  }, [])

  return (
    <div className="space-y-4 rounded-xl border border-slate-800 bg-slate-900/60 p-4">
      <h2 className="text-lg font-semibold">Dashboard</h2>
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard
          title="Burn Rate"
          value={burnRate ? `${(burnRate * 100).toFixed(1)}%` : '—'}
          subtitle="Total expenses / income"
        />
        <StatCard
          title="Savings Potential"
          value={`₹ ${savings.toFixed(0)}`}
          subtitle="Income – total spend"
        />
        <StatCard
          title="Month-End Prediction"
          value={`₹ ${prediction.toFixed(0)}`}
          subtitle="Estimated leftover"
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-lg border border-slate-800 bg-slate-950/50 p-4">
          <h3 className="mb-2 text-sm font-semibold text-slate-200">
            Category Breakdown
          </h3>
          {totalExpenses === 0 ? (
            <p className="text-xs text-slate-500">Enter some expenses to see chart.</p>
          ) : (
            <Pie data={pieData} options={pieOptions} />
          )}
        </div>

        <div className="rounded-lg border border-slate-800 bg-slate-950/50 p-4">
          <h3 className="mb-2 text-sm font-semibold text-slate-200">
            Anomaly Warnings
          </h3>
          {anomalies.length === 0 ? (
            <p className="text-xs text-emerald-400">
              No anomalies detected. You&apos;re on track!
            </p>
          ) : (
            <ul className="list-disc space-y-1 pl-4 text-xs text-amber-300">
              {anomalies.map((a, idx) => (
                <li key={idx}>{a}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}

function StatCard({
  title,
  value,
  subtitle
}: {
  title: string
  value: string
  subtitle: string
}) {
  return (
    <div className="space-y-1 rounded-lg border border-slate-800 bg-slate-950/40 p-3">
      <p className="text-xs uppercase tracking-wide text-slate-400">{title}</p>
      <p className="text-xl font-semibold">{value}</p>
      <p className="text-xs text-slate-500">{subtitle}</p>
    </div>
  )
}
