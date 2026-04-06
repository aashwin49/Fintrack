import { Moon, Sun, Download } from 'lucide-react'
import { exportToCSV } from '../utils/helpers'

export default function Navbar({ darkMode, setDarkMode, transactions, activePage, setActivePage }) {
  const pages = ['Dashboard', 'Transactions', 'Insights']

  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700 shadow-sm transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-14">

          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-emerald-500 flex items-center justify-center text-white font-bold text-sm">₹</div>
            <span className="font-semibold text-slate-800 dark:text-white tracking-tight">FinTrack</span>
          </div>

          <nav className="hidden sm:flex items-center gap-1">
            {pages.map(page => (
              <button
                key={page}
                onClick={() => setActivePage(page)}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors duration-150
                  ${activePage === page
                    ? 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
              >
                {page}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => exportToCSV(transactions)}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md transition-colors duration-150"
              title="Export CSV"
            >
              <Download size={15} />
              <span>Export</span>
            </button>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-md text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors duration-150"
              title="Toggle dark mode"
            >
              {darkMode ? <Sun size={17} /> : <Moon size={17} />}
            </button>
          </div>
        </div>

        <div className="sm:hidden flex gap-1 pb-2 overflow-x-auto">
          {pages.map(page => (
            <button
              key={page}
              onClick={() => setActivePage(page)}
              className={`flex-shrink-0 px-3 py-1 rounded-md text-sm font-medium transition-colors duration-150
                ${activePage === page
                  ? 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400'
                  : 'text-slate-500 dark:text-slate-400'
                }`}
            >
              {page}
            </button>
          ))}
        </div>
      </div>
    </header>
  )
}