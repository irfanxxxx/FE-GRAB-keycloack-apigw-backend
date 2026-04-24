
  //UTILITY FILE - Shared formatting functions
  //Locigal lebih enak di utils, bukan di component
 // Supaya bisa di reuse di berbagai component tanpa duplikasi
 

// Fungsi untuk mengubah key menjadi format yang lebih manusiawi
export function humanizeKey(key: string): string {
  return key
    .replace(/_/g, ' ')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/\b\w/g, (char) => char.toUpperCase())
}

export function renderResponseValue(value: any): React.ReactNode {
  if (value === null || value === undefined) {
    return <span className="text-gray-500">-</span>
  }

  if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
    return <span>{String(value)}</span>
  }

  if (Array.isArray(value)) {
    if (value.length === 0) {
      return <span className="text-gray-500">no items</span>
    }
    return (
      <ul className="list-disc list-inside space-y-2 text-sm text-gray-600">
        {value.map((item, index) => (
          <li key={index} className="space-y-1">
            {typeof item === 'object' ? renderResponseValue(item) : String(item)}
          </li>
        ))}
      </ul>
    )
  }

  if (typeof value === 'object') {
    const entries = Object.entries(value)
    if (entries.length === 0) {
      return <span className="text-gray-500">no data</span>
    }

    return (
      <div className="space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm text-gray-700">
        {entries.map(([key, nestedValue]) => (
          <div key={key} className="grid gap-2 sm:grid-cols-[140px_1fr]">
            <div className="text-xs font-medium uppercase tracking-wide text-slate-500">
              {humanizeKey(key)}
            </div>
            <div className="text-sm text-gray-600">{renderResponseValue(nestedValue)}</div>
          </div>
        ))}
      </div>
    )
  }

  return <span>{String(value)}</span>
}

export function renderResponseContent(responseData: any): React.ReactNode {
  if (typeof responseData === 'string') {
    return <p className="text-sm text-gray-700">{responseData}</p>
  }

  if (responseData === null || typeof responseData !== 'object') {
    return <p className="text-sm text-gray-700">{String(responseData)}</p>
  }

  const entries = Object.entries(responseData)
  if (entries.length === 0) {
    return <p className="text-sm text-gray-700">no response data.</p>
  }

  return (
    <div className="space-y-4">
      {entries.map(([key, value]) => (
        <div key={key} className="grid gap-2 sm:grid-cols-[150px_1fr]">
          <div className="text-sm font-medium text-gray-700">{humanizeKey(key)}</div>
          <div className="text-sm text-gray-600">{renderResponseValue(value)}</div>
        </div>
      ))}
    </div>
  )
}

export function formatValue(
  value: unknown,
  fallback: string = '-'
): string {
  if (value === null || value === undefined || value === '') {
    return fallback
  }
  return String(value)
}

