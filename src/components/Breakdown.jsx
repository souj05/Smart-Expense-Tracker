import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { CATEGORIES, format, sum } from '../utils'

export default function Breakdown({ expenses, selected, onSelect }) {
  const data = Object.keys(CATEGORIES).map((name) => ({
    name,
    value: sum(expenses.filter((e) => e.category === name)),
  }))

  return (
    <section className="panel grid items-center gap-4 sm:grid-cols-2">
      <div className="h-56">
        {expenses.length ? (
          <ResponsiveContainer>
            <PieChart>
              <Pie data={data.filter((d) => d.value > 0)} dataKey="value" nameKey="name" innerRadius={55} outerRadius={95}>
                {data.filter((d) => d.value > 0).map((d) => <Cell key={d.name} fill={CATEGORIES[d.name]} />)}
              </Pie>
              <Tooltip formatter={format} />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <p className="grid h-full place-items-center text-slate-500">No spending to chart.</p>
        )}
      </div>
      <ul>
        {data.map((d) => (
          <li key={d.name}>
            <button onClick={() => onSelect(selected === d.name ? '' : d.name)} aria-pressed={selected === d.name}
              className={`flex w-full items-center gap-2 rounded px-2 py-1.5 hover:bg-slate-100 ${selected === d.name ? 'bg-slate-100 font-semibold' : ''}`}>
              <span className="size-3 rounded-full" style={{ background: CATEGORIES[d.name] }} />
              {d.name}
              <span className="ml-auto tabular-nums">{format(d.value)}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
