export const STORAGE_KEY = 'fintrack_transactions'
export const DARK_MODE_KEY = 'fintrack_dark_mode'

export function loadTransactions() {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    return data ? JSON.parse(data) : null
  } catch {
    return null
  }
}

export function saveTransactions(transactions) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions))
}

export function loadDarkMode() {
  return localStorage.getItem(DARK_MODE_KEY) === 'true'
}

export function saveDarkMode(value) {
  localStorage.setItem(DARK_MODE_KEY, String(value))
}