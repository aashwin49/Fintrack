import { useState } from 'react'
import { X, PlusCircle } from 'lucide-react'

const INCOME_CATS  = ['Salary', 'Freelance', 'Investment', 'Other']
const EXPENSE_CATS = ['Rent', 'Food', 'Transport', 'Shopping', 'Utilities', 'Entertainment', 'Health', 'Education', 'Other']

const defaultForm = {
  type: 'expense',
  amount: '',
  category: 'Food',
  date: new Date().toISOString().slice(0, 10),
  note: '',
}

export default function AddTransactionForm({ onAdd, onClose }) {
  const [form, setForm] = useState(defaultForm)
  const [error, setError] = useState('')

  const categories = form.type === 'income' ? INCOME_CATS : EXPENSE_CATS

  function handleTypeChange(type) {
    setForm({ ...form, type, category: type === 'income' ? 'Salary' : 'Food' })
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.amount || isNaN(form.amount) || Number(form.amount) <= 0) {
      setError('Enter a valid amount greater than 0')
      return
    }
    onAdd({
      id: Date.now().toString(),
      type: form.type,
      amount: parseFloat(form.amount),
      category: form.category,
      date: form.date,
      note: form.note.trim(),
    })
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl w-full max-w-md fade-in border border-slate-200 dark:border-slate-700">

        <div className="flex items-center justify-between px-6 pt-5 pb-4 border-b border-slate-100 dark:border-slate-700">
          <h2 className="font-semibold text-slate-800 dark:text-white flex items-center gap-2">
            <PlusCircle size={18} className="text-emerald-500" /> Add Transaction
          </h2>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-500 transition-colors">
            <X size={17} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">

          <div>
            <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">Type</label>
            <div className="flex rounded-lg overflow-hidden border border-slate-200 dark:border-slate-600">
              {['income', 'expense'].map(t => (
                <button
                  type="button"
                  key={t}
                  onClick={() => handleTypeChange(t)}
                  className={`flex-1 py-2 text-sm font-medium capitalize transition-colors duration-150
                    ${form.type === t
                      ? t === 'income'
                        ? 'bg-emerald-500 text-white'
                        : 'bg-red-500 text-white'
                      : 'bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700'
                    }`}
                >
                  {t === 'income' ? '↑ Income' : '↓ Expense'}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">Amount (₹)</label>
            <input
              type="number"
              placeholder="e.g. 5000"
              value={form.amount}
              onChange={e => { setForm({ ...form, amount: e.target.value }); setError('') }}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white text-sm outline-none focus:ring-2 focus:ring-emerald-400 transition font-mono"
            />
            {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">Category</label>
            <select
              value={form.category}
              onChange={e => setForm({ ...form, category: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white text-sm outline-none focus:ring-2 focus:ring-emerald-400 transition"
            >
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">Date</label>
            <input
              type="date"
              value={form.date}
              onChange={e => setForm({ ...form, date: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white text-sm outline-none focus:ring-2 focus:ring-emerald-400 transition"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">Note (optional)</label>
            <input
              type="text"
              placeholder="Short description..."
              value={form.note}
              onChange={e => setForm({ ...form, note: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white text-sm outline-none focus:ring-2 focus:ring-emerald-400 transition"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white font-medium text-sm transition-colors duration-150"
          >
            Add Transaction
          </button>
        </form>
      </div>
    </div>
  )
}