import { useApiAccessPresenter } from '../hooks/useApiAccessPresenter'
import { ApiAccessForm } from '../components/ApiAccessForm'

export default function ApiAccessPage() {
  const { data, error, loading, onSubmit } = useApiAccessPresenter()

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">API Access</h1>
      <ApiAccessForm onSubmit={onSubmit} loading={loading} />
      {error && <p className="text-red-500">{error}</p>}
      {data && (
        <pre className="bg-gray-100 p-4 mt-4 rounded">
          {JSON.stringify(data, null, 2)}
        </pre>
      )}
    </div>
  )
}