import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export default function DashboardPage() {
  const navigate = useNavigate()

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

          {/* <div className="bg-white rounded-2xl border border-gray-200 p-6 flex flex-col justify-between">
            <div>
              <p className="text-sm text-gray-500">Upload Mastercat</p>
              <p className="text-xl font-semibold text-gray-900 mt-2">Excel Mastercat Upload</p>
              <p className="text-sm text-gray-600 mt-2">Unggah file Excel untuk memperbarui data master category.</p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/upload-mastercat')}
              className="mt-6 inline-flex items-center justify-center rounded-xl bg-purple-600 px-4 py-2 text-sm font-semibold text-white hover:bg-purple-700 transition-colors"
            >
              Buka Upload
            </button>
          </div> */}
        </div>
      </main>
    </div>
  )
}

