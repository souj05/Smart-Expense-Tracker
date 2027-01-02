import { CATEGORIES, format, sum, today } from '../utils'

const label = (date) =>
  date === today() ? 'Today'
    : new Date(`${date}T00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })

export default function ExpenseList({ expenses, grouped, onDelete, onEdit }) {
  if (!expenses.length) return <p className="panel text-slate-500">No expenses to show. Add one or clear your filters.</p>

  // Input is already sorted, so insertion order keeps groups in order
  const groups = {}
  for (const e of expenses) (groups[grouped ? e.date : 'all'] ??= []).push(e)

  return Object.entries(groups).map(([key, items]) => (
    <section key={key} className="panel">
      <h3 className="flex justify-between border-b border-slate-200 pb-2 font-semibold">
        <span>{grouped ? label(key) : 'Highest first'}</span>
        <span className="tabular-nums">{format(sum(items))}</span>
      </h3>
      <ul className="divide-y divide-slate-100">
        {items.map((e) => (
          <li key={e.id} className="flex items-center gap-3 py-3">
            <span className="h-8 w-1 rounded" style={{ background: CATEGORIES[e.category] }} />
            <div className="min-w-0 flex-1">
              <p className="truncate">{e.note || e.category}</p>
              <p className="text-sm text-slate-500">{e.category}{!grouped && `, ${label(e.date)}`}</p>
            </div>
            <span className="tabular-nums">{format(e.amount)}</span>
            <button onClick={() => onEdit(e.id)} className="text-sm text-indigo-700 hover:underline">Edit</button>
            <button onClick={() => window.confirm('Delete this expense?') && onDelete(e.id)}
              className="text-sm text-red-700 hover:underline">Delete</button>
          </li>
        ))}
      </ul>
    </section>
  ))
}