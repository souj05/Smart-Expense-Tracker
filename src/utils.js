export const CATEGORIES = { Food: '#e8590c', Travel: '#1c7ed6', Bills: '#7048e8', Shopping: '#d6336c', Others: '#0ca678' }

const money = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' })
export const format = (n) => money.format(n)

// Local date as YYYY-MM-DD (toISOString would use UTC and can be a day off)
export const today = () => new Date().toLocaleDateString('en-CA')

export const sum = (list) => list.reduce((total, e) => total + Math.round(e.amount * 100), 0) / 100
