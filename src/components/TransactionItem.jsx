import { Trash2 } from 'lucide-react'
import { formatCurrency, formatDate } from '../utils/helpers'

const categoryEmoji = {
  Salary: '💼', Freelance: '💻', Investment: '📈', Other: '💰',
  Rent: '🏠', Food: '🍔', Transport: '🚌', Shopping: '🛍️',
  Utilities: '💡', Entertainment: '🎬', Health: '💊', Education: '📚',
}

export default function TransactionItem({ transaction, onDelete }) {
  const { id, type, category, amount, date, note } = transaction
  const isIncome = type === 'income'

  return (
    <div className="flex items-center justify-between py-3 border-b border-slate-100 dark:border-slate-700 last:border-0 group fade-in">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-lg flex-shrink-0">
          {categoryEmoji[category] }
        </div>
        <div>
          <p className="text-sm font-medium text-slate-800 dark:text-slate-100">{category}</p>
          <p className="text-xs text-slate-400 dark:text-slate-500">{note || formatDate(date)}</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="text-right">
          <p className={`text-sm font-semibold font-mono ${isIncome ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-500 dark:text-red-400'}`}>
            {isIncome ? '+' : '-'}{formatCurrency(amount)}
          </p>
          <p className="text-xs text-slate-400 dark:text-slate-500">{formatDate(date)}</p>
        </div>
        <button
          onClick={() => onDelete(id)}
          className="p-1.5 rounded-md text-slate-300 dark:text-slate-600 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 opacity-0 group-hover:opacity-100 transition-all duration-150"
        >
          <Trash2 size={14} />
        </button>
      </div>
    </div>
  )
}