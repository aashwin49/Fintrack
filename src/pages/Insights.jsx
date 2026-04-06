import { useMemo } from 'react'
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
} from 'recharts'
import { formatCurrency, groupByCategory, groupByMonth } from '../utils/helpers'

const PIE_COLORS = ['#34d399','#f87171','#60a5fa','#fbbf24','#a78bfa','#fb923c','#2dd4bf','#e879f9']

const CustomPieTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-3 shadow-lg text-xs">
      <p className="font-semibold text-slate-700 dark:text-slate-200">{payload[0].name}</p>
      <p className="font-mono text-red-500">{formatCurrency(payload[0].value)}</p>
    </div>
  )
}

const CustomBarTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-3 shadow-lg text-xs">
      <p className="font-semibold text-slate-700 dark:text-slate-200 mb-1">{label}</p>
      {payload.map(p => (
        <p key={p.name} style={{ color: p.color }} className="font-mono">
          {p.name === 'income' ? '↑' : '↓'} {formatCurrency(p.value)}
        </p>
      ))}
    </div>
  )
}

export default function Insights({ transactions }) {
  const categoryData = useMemo(() => groupByCategory(transactions), [transactions])
  const monthlyData  = useMemo(() => groupByMonth(transactions), [transactions])

  const topCategory = categoryData.sort((a, b) => b.value - a.value)[0]

  const totalExpenses = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0)
  const totalIncome   = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0)
  const savingsRate   = totalIncome > 0 ? (((totalIncome - totalExpenses) / totalIncome) * 100).toFixed(1) : 0

  if (transactions.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-16 text-center fade-in transition-colors duration-300">
        <p className="text-4xl mb-3">📊</p>
        <p className="text-slate-500 dark:text-slate-400 text-sm">Add some transactions to see insights</p>
      </div>
    )
  }

  return (
    <div className="space-y-5 fade-in">

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Savings Rate',   value: `${savingsRate}%`,              color: 'text-emerald-500' },
          { label: 'Top Expense',    value: topCategory?.name || 'N/A',     color: 'text-red-500' },
          { label: 'Total Income',   value: formatCurrency(totalIncome),    color: 'text-blue-500' },
          { label: 'Total Spent',    value: formatCurrency(totalExpenses),  color: 'text-orange-500' },
        ].map(item => (
          <div key={item.label} className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4 transition-colors duration-300">
            <p className="text-xs text-slate-400 dark:text-slate-500 mb-1">{item.label}</p>
            <p className={`font-semibold text-base font-mono ${item.color}`}>{item.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-5 transition-colors duration-300">
          <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-200 mb-4">Expenses by Category</h2>
          {categoryData.length === 0 ? (
            <div className="h-64 flex items-center justify-center text-slate-400 text-sm">No expense data</div>
          ) : (
            <>
              <ResponsiveContainer width="100%" height={240}>
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {categoryData.map((_, i) => (
                      <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomPieTooltip />} />
                  <Legend
                    iconType="circle"
                    iconSize={8}
                    formatter={(v) => <span className="text-xs text-slate-600 dark:text-slate-300">{v}</span>}
                  />
                </PieChart>
              </ResponsiveContainer>

              <div className="mt-2 space-y-2">
                {categoryData.slice(0, 5).map((cat, i) => (
                  <div key={cat.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: PIE_COLORS[i % PIE_COLORS.length] }} />
                      <span className="text-xs text-slate-600 dark:text-slate-300">{cat.name}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-24 h-1.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${(cat.value / categoryData[0].value * 100).toFixed(0)}%`,
                            background: PIE_COLORS[i % PIE_COLORS.length]
                          }}
                        />
                      </div>
                      <span className="text-xs font-mono text-slate-500 dark:text-slate-400 w-20 text-right">{formatCurrency(cat.value)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-5 transition-colors duration-300">
          <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-200 mb-4">Monthly Comparison</h2>
          {monthlyData.length === 0 ? (
            <div className="h-64 flex items-center justify-center text-slate-400 text-sm">No data yet</div>
          ) : (
            <>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={monthlyData} barGap={4}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" className="dark:opacity-10" />
                  <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} />
                  <Tooltip content={<CustomBarTooltip />} cursor={{ fill: 'transparent' }} />
                  <Bar dataKey="income"   name="income"   fill="#34d399" radius={[4,4,0,0]} />
                  <Bar dataKey="expenses" name="expenses" fill="#f87171" radius={[4,4,0,0]} />
                </BarChart>
              </ResponsiveContainer>
              <div className="flex gap-4 mt-1">
                <span className="flex items-center gap-1.5 text-xs text-slate-400"><span className="w-2.5 h-2.5 rounded-sm bg-emerald-400 inline-block"></span>Income</span>
                <span className="flex items-center gap-1.5 text-xs text-slate-400"><span className="w-2.5 h-2.5 rounded-sm bg-red-400 inline-block"></span>Expenses</span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}