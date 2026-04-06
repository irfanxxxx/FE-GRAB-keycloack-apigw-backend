import { useState } from 'react'
import uploadService from '../services/uploadService'

export function useUploadPresenter() {
  const [progress, setProgress] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [uploadedFile, setUploadedFile] = useState<string | null>(null)

  const onFileSubmit = async (file: File) => {
    try {
      setLoading(true)
      setError(null)
      setSuccess(false)
      setProgress(0)

      await uploadService.uploadFile(file, setProgress)

      setUploadedFile(file.name)
      setSuccess(true)
      setProgress(100)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed')
      setProgress(0)
    } finally {
      setLoading(false)
    }
  }

  const reset = () => {
    setProgress(0)
    setError(null)
    setSuccess(false)
    setUploadedFile(null)
  }

  return { progress, loading, error, success, uploadedFile, onFileSubmit, reset }
}

