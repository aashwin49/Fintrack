import { useState } from 'react'
import { Plus, Search } from 'lucide-react'
import TransactionItem from '../components/TransactionItem'
import AddTransactionForm from '../components/AddTransactionForm'
import { exportToCSV } from '../utils/helpers'
import { Download } from 'lucide-react'

export default function Transactions({ transactions, onAdd, onDelete }) {
  const [showForm, setShowForm] = useState(false)
  const [filter, setFilter]     = useState('all')
  const [search, setSearch]     = useState('')

  const filtered = transactions
    .filter(t => filter === 'all' || t.type === filter)
    .filter(t => {
      const q = search.toLowerCase()
      return !q || t.category.toLowerCase().includes(q) || (t.note && t.note.toLowerCase().includes(q))
    })
    .sort((a, b) => new Date(b.date) - new Date(a.date))

  return (
    <div className="space-y-5 fade-in">

      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4 transition-colors duration-300">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">

          <div className="relative flex-1">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search by category or note..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white text-sm outline-none focus:ring-2 focus:ring-emerald-400 transition"
            />
          </div>

          <div className="flex gap-1.5">
            {['all', 'income', 'expense'].map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium capitalize transition-colors duration-150
                  ${filter === f
                    ? f === 'income'
                      ? 'bg-emerald-500 text-white'
                      : f === 'expense'
                      ? 'bg-red-500 text-white'
                      : 'bg-slate-800 dark:bg-white text-white dark:text-slate-900'
                    : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
                  }`}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => exportToCSV(transactions)}
              className="flex items-center gap-1.5 px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
            >
              <Download size={14} /> CSV
            </button>
            <button
              onClick={() => setShowForm(true)}
              className="flex items-center gap-1.5 px-3 py-2 text-sm rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white font-medium transition-colors duration-150"
            >
              <Plus size={15} /> Add
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-5 transition-colors duration-300">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-200">All Transactions</h2>
          <span className="text-xs text-slate-400">{filtered.length} result{filtered.length !== 1 ? 's' : ''}</span>
        </div>

        {filtered.length === 0 ? (
          <div className="py-16 flex flex-col items-center gap-3 text-slate-400">
            <span className="text-4xl">🔍</span>
            <p className="text-sm">No transactions found</p>
            {transactions.length === 0 && (
              <button
                onClick={() => setShowForm(true)}
                className="mt-1 text-sm text-emerald-500 hover:underline"
              >
                Add your first transaction →
              </button>
            )}
          </div>
        ) : (
          filtered.map(t => (
            <TransactionItem key={t.id} transaction={t} onDelete={onDelete} />
          ))
        )}
      </div>

      {showForm && <AddTransactionForm onAdd={onAdd} onClose={() => setShowForm(false)} />}
    </div>
  )
}