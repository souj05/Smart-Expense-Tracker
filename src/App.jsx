import { useState } from 'react'
import ExpenseForm from './components/ExpenseForm'
import Filters from './components/Filters'
import Breakdown from './components/Breakdown'
import CategoryBar from './components/CategoryBar'
import ExpenseList from './components/ExpenseList'
import useExpenses from './useExpenses'
import { format, sum } from './utils'

const NO_FILTERS = { search: '', category: '', from: '', to: '', min: '', max: '', sort: 'recent' }

export default function App() {
  const { expenses, addExpense, deleteExpense, updateExpense } = useExpenses()
  const [editingId, setEditingId] = useState(null)
  const editing = expenses.find((e) => e.id === editingId)
  const [filters, setFilters] = useState(NO_FILTERS)
  const setFilter = (key, value) => setFilters((f) => ({ ...f, [key]: value }))

  const { search, category, from, to, min, max, sort } = filters
  // Everything except category, so the charts keep showing the full distribution
  const inRange = expenses.filter((e) =>
    e.note.toLowerCase().includes(search.trim().toLowerCase()) &&
    (!from || e.date >= from) && (!to || e.date <= to) &&
    (min === '' || e.amount >= Number(min)) && (max === '' || e.amount <= Number(max)))

  const visible = inRange
    .filter((e) => !category || e.category === category)
    .sort((a, b) => sort === 'highest'
      ? b.amount - a.amount
      : b.date.localeCompare(a.date) || b.createdAt - a.createdAt)

  return (
    <main className="mx-auto max-w-5xl space-y-5 p-4 md:p-8">
      <header className="rounded-lg bg-indigo-950 p-6 text-white">
        <h1 className="text-xl">Expense Tracker</h1>
        <p className="mt-2 text-5xl font-extrabold tabular-nums break-words">{format(sum(visible))}</p>
        <p className="text-indigo-200">
          Showing {visible.length} of {expenses.length} expenses. All-time total: {format(sum(expenses))}
        </p>
      </header>
      <div className="grid items-start gap-5 md:grid-cols-[300px_1fr]">
        <ExpenseForm
          key={editing?.id ?? 'new'}
          editing={editing}
          onAdd={addExpense}
          onSave={(expense) => { updateExpense(expense); setEditingId(null) }}
          onCancel={() => setEditingId(null)}
        />
        <div className="min-w-0 space-y-5">
          <Breakdown expenses={inRange} selected={category} onSelect={(c) => setFilter('category', c)} />
          <CategoryBar expenses={inRange} />
          <Filters filters={filters} onChange={setFilter} onClear={() => setFilters(NO_FILTERS)} />
          <ExpenseList expenses={visible} grouped={sort === 'recent'} onDelete={deleteExpense} onEdit={setEditingId} />
        </div>
      </div>
    </main>
  )
}