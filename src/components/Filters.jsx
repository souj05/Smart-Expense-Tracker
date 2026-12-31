import { CATEGORIES } from '../utils'

export default function Filters({ filters, onChange, onClear }) {
  const input = (key, label, type) => (
    <label className="block text-sm">{label}
      <input className="field" type={type} min={type === 'number' ? 0 : undefined}
        value={filters[key]} onChange={(e) => onChange(key, e.target.value)} />
    </label>
  )

  return (
    <section className="panel grid grid-cols-2 gap-3 md:grid-cols-4">
      {input('search', 'Search notes', 'search')}
      <label className="block text-sm">Category
        <select className="field" value={filters.category} onChange={(e) => onChange('category', e.target.value)}>
          <option value="">All categories</option>
          {Object.keys(CATEGORIES).map((c) => <option key={c}>{c}</option>)}
        </select>
      </label>
      {input('from', 'From date', 'date')}
      {input('to', 'To date', 'date')}
      {input('min', 'Minimum amount', 'number')}
      {input('max', 'Maximum amount', 'number')}
      <label className="block text-sm">Sort by
        <select className="field" value={filters.sort} onChange={(e) => onChange('sort', e.target.value)}>
          <option value="recent">Most recent</option>
          <option value="highest">Highest amount</option>
        </select>
      </label>
      <button onClick={onClear} className="self-end rounded-md border border-slate-300 py-2 hover:bg-slate-50">Clear filters</button>
    </section>
  )
}
