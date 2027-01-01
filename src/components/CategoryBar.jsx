import { useEffect, useRef } from 'react'
import Chart from 'chart.js/auto'
import { CATEGORIES, format, sum } from '../utils'

export default function CategoryBar({ expenses }) {
  const canvas = useRef(null)

  useEffect(() => {
    const names = Object.keys(CATEGORIES)
    const chart = new Chart(canvas.current, {
      type: 'bar',
      data: {
        labels: names,
        datasets: [{
          data: names.map((n) => sum(expenses.filter((e) => e.category === n))),
          backgroundColor: Object.values(CATEGORIES),
        }],
      },
      options: {
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: { callbacks: { label: (item) => format(item.raw) } },
        },
        scales: { y: { beginAtZero: true } },
      },
    })
    return () => chart.destroy()
  }, [expenses])

  return (
    <section className="panel">
      <h2 className="mb-3 text-lg font-semibold">Spending by category</h2>
      <div className="relative h-56">
        <canvas ref={canvas} role="img" aria-label="Bar chart of spending by category" />
      </div>
    </section>
  )
}
