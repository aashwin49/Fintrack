import { useMemo } from 'react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import StatCard from '../components/StatCard'
import TransactionItem from '../components/TransactionItem'
import { formatCurrency, groupByMonth } from '../utils/helpers'

const CustomTooltip = ({ active, payload, label }) => {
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

export default function Dashboard({ transactions, onDelete }) {
  const totalIncome   = useMemo(() => transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0), [transactions])
  const totalExpenses = useMemo(() => transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0), [transactions])
  const balance       = totalIncome - totalExpenses

  const recent      = [...transactions].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5)
  const monthlyData = useMemo(() => groupByMonth(transactions), [transactions])

  return (
    <div className="space-y-6 fade-in">

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard label="Total Balance" value={formatCurrency(balance)} sub="Income minus Expenses" accent={balance >= 0 ? 'green' : 'red'} />
        <StatCard label="Total Income"  value={formatCurrency(totalIncome)}   sub={`${transactions.filter(t => t.type === 'income').length} transactions`}  accent="blue" />
        <StatCard label="Total Expenses" value={formatCurrency(totalExpenses)} sub={`${transactions.filter(t => t.type === 'expense').length} transactions`} accent="red" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">

        <div className="lg:col-span-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-5 transition-colors duration-300">
          <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-200 mb-4">Monthly Overview</h2>
          {monthlyData.length === 0 ? (
            <div className="h-48 flex items-center justify-center text-slate-400 text-sm">No data yet</div>
          ) : (
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={monthlyData} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" className="dark:opacity-10" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: 'transparent' }} />
                <Bar dataKey="income"   name="income"   fill="#34d399" radius={[4,4,0,0]} />
                <Bar dataKey="expenses" name="expenses" fill="#f87171" radius={[4,4,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
          <div className="flex gap-4 mt-2">
            <span className="flex items-center gap-1 text-xs text-slate-400"><span className="w-2.5 h-2.5 rounded-sm bg-emerald-400 inline-block"></span>Income</span>
            <span className="flex items-center gap-1 text-xs text-slate-400"><span className="w-2.5 h-2.5 rounded-sm bg-red-400 inline-block"></span>Expenses</span>
          </div>
        </div>

        <div className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-5 transition-colors duration-300">
          <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-200 mb-3">Recent Transactions</h2>
          {recent.length === 0 ? (
            <div className="h-48 flex flex-col items-center justify-center text-slate-400 gap-2">
              <span className="text-3xl">💸</span>
              <p className="text-sm">No transactions yet</p>
            </div>
          ) : (
            <div>
              {recent.map(t => (
                <TransactionItem key={t.id} transaction={t} onDelete={onDelete} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}