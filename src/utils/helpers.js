export function formatCurrency(amount) {

  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}

export function formatDate(dateStr) {
  const d = new Date(dateStr)
  return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
}

export function getMonthName(monthIndex) {
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
  return months[monthIndex]
}

export function groupByMonth(transactions) {
  const map = {}
  transactions.forEach(t => {
    const d = new Date(t.date)
    const key = `${getMonthName(d.getMonth())} ${d.getFullYear()}`
    if (!map[key]) map[key] = { month: key, income: 0, expenses: 0 }
    if (t.type === 'income') map[key].income += t.amount
    else map[key].expenses += t.amount
  })
  return Object.values(map).slice(-6)
}

export function groupByCategory(transactions) {
  const map = {}
  transactions
    .filter(t => t.type === 'expense')
    .forEach(t => {
      if (!map[t.category]) map[t.category] = 0
      map[t.category] += t.amount
    })
  return Object.entries(map).map(([name, value]) => ({ name, value }))
}

export function exportToCSV(transactions) {
  const headers = ['Date', 'Type', 'Category', 'Amount', 'Note']
  const rows = transactions.map(t => [
    t.date, t.type, t.category, t.amount, t.note || ''
  ])
  const csvContent = [headers, ...rows]
    .map(row => row.join(','))
    .join('\n')

  const blob = new Blob([csvContent], { type: 'text/csv' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `fintrack_export_${new Date().toISOString().slice(0,10)}.csv`
  a.click()
  URL.revokeObjectURL(url)
}

export const SEED_TRANSACTIONS = [
  { id: '1', type: 'income',  category: 'Salary',      amount: 85000, date: '2025-11-01', note: 'Monthly salary' },
  { id: '2', type: 'expense', category: 'Rent',         amount: 18000, date: '2025-11-03', note: 'House rent' },
  { id: '3', type: 'expense', category: 'Food',         amount: 4200,  date: '2025-11-07', note: 'Groceries + eating out' },
  { id: '4', type: 'expense', category: 'Transport',    amount: 2100,  date: '2025-11-10', note: 'Cab & metro' },
  { id: '5', type: 'income',  category: 'Freelance',    amount: 12000, date: '2025-11-12', note: 'Web project' },
  { id: '6', type: 'expense', category: 'Shopping',     amount: 5800,  date: '2025-11-15', note: 'Clothes & stuff' },
  { id: '7', type: 'expense', category: 'Utilities',    amount: 1800,  date: '2025-11-18', note: 'Electricity + wifi' },
  { id: '8', type: 'expense', category: 'Entertainment',amount: 1200,  date: '2025-11-20', note: 'Movies & OTT' },
  { id: '9', type: 'income',  category: 'Salary',       amount: 85000, date: '2025-12-01', note: 'Monthly salary' },
  { id:'10', type: 'expense', category: 'Rent',         amount: 18000, date: '2025-12-03', note: 'House rent' },
  { id:'11', type: 'expense', category: 'Food',         amount: 5100,  date: '2025-12-08', note: 'December groceries' },
  { id:'12', type: 'expense', category: 'Health',       amount: 3200,  date: '2025-12-11', note: 'Doctor & pharmacy' },
  { id:'13', type: 'income',  category: 'Investment',   amount: 4500,  date: '2025-12-14', note: 'Dividend payout' },
  { id:'14', type: 'expense', category: 'Shopping',     amount: 9500,  date: '2025-12-20', note: 'Christmas gifts' },
  { id:'15', type: 'expense', category: 'Transport',    amount: 1600,  date: '2024-12-22', note: 'Travel home' },
  { id:'16', type: 'income',  category: 'Salary',       amount: 85000, date: '2026-01-01', note: 'Monthly salary' },
  { id:'17', type: 'expense', category: 'Rent',         amount: 18000, date: '2026-01-03', note: 'House rent' },
  { id:'18', type: 'expense', category: 'Food',         amount: 3800,  date: '2026-01-09', note: 'January groceries' },
  { id:'19', type: 'expense', category: 'Utilities',    amount: 2100,  date: '2026-01-13', note: 'Bills' },
  { id:'20', type: 'income',  category: 'Freelance',    amount: 8000,  date: '2026-01-18', note: 'Design work' },
]