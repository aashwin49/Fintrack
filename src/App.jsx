import { useState, useEffect } from 'react'
import { Plus } from 'lucide-react'
import Navbar from './components/Navbar'
import Dashboard from './pages/Dashboard'
import Transactions from './pages/Transactions'
import Insights from './pages/Insights'
import AddTransactionForm from './components/AddTransactionForm'
import {
  loadTransactions, saveTransactions,
  loadDarkMode, saveDarkMode
} from './utils/storage'
import { SEED_TRANSACTIONS } from './utils/helpers'

export default function App() {
  const [transactions, setTransactions] = useState([])
  const [darkMode, setDarkMode]         = useState(false)
  const [activePage, setActivePage]     = useState('Dashboard')
  const [showForm, setShowForm]         = useState(false)

  useEffect(() => {
    const saved = loadTransactions()
    setTransactions(saved ?? SEED_TRANSACTIONS)
    setDarkMode(loadDarkMode())
  }, [])
  useEffect(() => {
    saveTransactions(transactions)
  }, [transactions])

  useEffect(() => {
    saveDarkMode(darkMode)
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  function addTransaction(tx) {
    setTransactions(prev => [tx, ...prev])
  }

  function deleteTransaction(id) {
    setTransactions(prev => prev.filter(t => t.id !== id))
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-300 font-sans">
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        transactions={transactions}
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
        {activePage === 'Dashboard'    && <Dashboard    transactions={transactions} onDelete={deleteTransaction} />}
        {activePage === 'Transactions' && <Transactions transactions={transactions} onAdd={addTransaction} onDelete={deleteTransaction} />}
        {activePage === 'Insights'     && <Insights     transactions={transactions} />}
      </main>

      {activePage !== 'Transactions' && (
        <button
          onClick={() => setShowForm(true)}
          className="fixed bottom-6 right-6 w-12 h-12 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white shadow-lg flex items-center justify-center transition-all duration-150 hover:scale-105 active:scale-95"
          title="Add transaction"
        >
          <Plus size={22} />
        </button>
      )}

      {showForm && <AddTransactionForm onAdd={addTransaction} onClose={() => setShowForm(false)} />}
    </div>
  )
}