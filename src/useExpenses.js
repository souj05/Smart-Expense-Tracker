import { useEffect, useState } from 'react'

const KEY = 'expenses'

function load() {
  try {
    const data = JSON.parse(localStorage.getItem(KEY))
    return Array.isArray(data) ? data : []
  } catch {
    return []
  }
}

export default function useExpenses() {
  const [expenses, setExpenses] = useState(load)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(expenses))
    } catch (err) {
      console.error('Could not save expenses', err)
    }
  }, [expenses])

   const addExpense = (expense) =>
    setExpenses((list) => [{ ...expense, id: crypto.randomUUID(), createdAt: Date.now() }, ...list])

  const deleteExpense = (id) => setExpenses((list) => list.filter((e) => e.id !== id))

  const updateExpense = (updated) =>
    setExpenses((list) => list.map((e) => (e.id === updated.id ? updated : e)))

  return { expenses, addExpense, deleteExpense, updateExpense }
}
