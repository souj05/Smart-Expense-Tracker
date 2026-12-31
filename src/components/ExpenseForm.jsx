import { useState } from 'react'
import { CATEGORIES, today } from '../utils'

const empty = () => ({ amount: '', category: 'Food', date: today(), note: '' })

export default function ExpenseForm({ onAdd }) {
  const [form, setForm] = useState(empty)
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const amount = Math.round(Number(form.amount) * 100) / 100
    if (!(amount > 0)) return
    onAdd({ ...form, amount, note: form.note.trim() })
    setForm(empty())
  }

  return (
    <form onSubmit={submit} className="panel space-y-3">
      <h2 className="text-lg font-semibold">Add expense</h2>
      <label className="block">Amount (₹)
        <input className="field" type="number" min="0.01" step="0.01" required value={form.amount} onChange={set('amount')} />
      </label>
      <label className="block">Category
        <select className="field" value={form.category} onChange={set('category')}>
          {Object.keys(CATEGORIES).map((c) => <option key={c}>{c}</option>)}
        </select>
      </label>
      <label className="block">Date
        <input className="field" type="date" required value={form.date} onChange={set('date')} />
      </label>
      <label className="block">Note
        <input className="field" maxLength={80} value={form.note} onChange={set('note')} />
      </label>
      <button className="w-full rounded-md bg-indigo-700 py-2 font-semibold text-white hover:bg-indigo-800">Add expense</button>
    </form>
  )
}
