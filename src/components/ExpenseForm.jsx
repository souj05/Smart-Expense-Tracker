import { useState } from 'react'
import { CATEGORIES, today } from '../utils'

const empty = () => ({ amount: '', category: 'Food', date: today(), note: '' })

export default function ExpenseForm({ editing, onAdd, onSave, onCancel }) {
  const [form, setForm] = useState(() =>
    editing
      ? { amount: editing.amount, category: editing.category, date: editing.date, note: editing.note }
      : empty())
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const amount = Math.round(Number(form.amount) * 100) / 100
    if (!(amount > 0)) return
    const values = { ...form, amount, note: form.note.trim() }
    if (editing) onSave({ ...editing, ...values })
    else onAdd(values)
    setForm(empty())
  }

  return (
    <form onSubmit={submit} className="panel space-y-3">
      <h2 className="text-lg font-semibold">{editing ? 'Edit expense' : 'Add expense'}</h2>
      <label className="block">Amount (₹)
        <input className="field" type="number" min="0.01" step="0.01" required autoFocus={!!editing} value={form.amount} onChange={set('amount')} />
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
      <button className="w-full rounded-md bg-indigo-700 py-2 font-semibold text-white hover:bg-indigo-800">
        {editing ? 'Save changes' : 'Add expense'}
      </button>
      {editing && (
        <button type="button" onClick={onCancel} className="w-full py-1 text-slate-600 hover:underline">Cancel</button>
      )}
    </form>
  )
}
