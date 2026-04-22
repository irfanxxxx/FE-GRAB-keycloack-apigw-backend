import { useState } from 'react'
import { z } from 'zod'
import { apiAccessService } from '../services/apiAccessService'
import type { ApiResponse } from '../services/apiAccessService'

export const apiAccessSchema = z.object({
  endpoint: z.string().url('Invalid URL').default('http://localhost:8080/api/grab/v1/upload/master_cat_details'),
  method: z.enum(['GET', 'POST', 'UPLOAD']).default('UPLOAD'),  // Tambah 'UPLOAD' untuk file
  payload: z.string().optional(),
  file: z.instanceof(File).optional(),  // Tambah field file
})

export type ApiAccessFormValues = z.infer<typeof apiAccessSchema>

export function useApiAccessPresenter() {
  const [data, setData] = useState<ApiResponse | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const onSubmit = async (values: ApiAccessFormValues) => {
    try {
      setLoading(true)
      setError(null)
      let result: ApiResponse
      if (values.method === 'UPLOAD' && values.file) {
        result = await apiAccessService.uploadFile(values.endpoint, values.file)
      } else if (values.method === 'GET') {
        result = await apiAccessService.fetchData(values.endpoint)
      } else {
        const payload = values.payload ? JSON.parse(values.payload) : {}
        result = await apiAccessService.postData(values.endpoint, payload)
      }
      setData(result)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'API call failed')
    } finally {
      setLoading(false)
    }
  }

  return { data, error, loading, onSubmit }
}