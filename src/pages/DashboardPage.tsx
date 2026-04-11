import { useEffect } from 'react'

export default function DashboardPage() {
  useEffect(() => {
    // Dashboard initialization
  }, [])

  return (
    <div className="min-h-screen bg-gray-50">

      <main className="p-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { label: 'Total Users', value: '—' },
            { label: 'Revenue', value: '—' },
            { label: 'Active Sessions', value: '—' },
          ].map((stat) => (
            <div key={stat.label} className="bg-white rounded-2xl border border-gray-200 p-6">
              <p className="text-sm text-gray-500">{stat.label}</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{stat.value}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}

