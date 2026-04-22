import { useState } from 'react'
import uploadService from '../services/uploadService'

type UploadFn = (file: File, onProgress?: (percent: number) => void) => Promise<any>

interface UseUploadPresenterOptions {
  uploadFn?: UploadFn
}

export function useUploadPresenter({ uploadFn }: UseUploadPresenterOptions = {}) {
  const [progress, setProgress] = useState(0)
  const [loading, setLoading] = useState(false)
  const [processing, setProcessing] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [uploadedFile, setUploadedFile] = useState<string | null>(null)
  const [responseData, setResponseData] = useState<any | null>(null)

  const handleProgress = (percent: number) => {
    setProgress(percent)
    setProcessing(percent >= 100)
  }

  const onFileSubmit = async (file: File) => {
    try {
      setLoading(true)
      setError(null)
      setSuccess(false)
      setProgress(0)
      setProcessing(false)
      setResponseData(null)

      const upload = uploadFn ?? uploadService.uploadFile
      const result = await upload(file, handleProgress)

      setUploadedFile(file.name)
      setResponseData(result)
      setSuccess(true)
      setProgress(100)
      setProcessing(false)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed')
      setProgress(0)
      setProcessing(false)
    } finally {
      setLoading(false)
    }
  }

  const reset = () => {
    setProgress(0)
    setError(null)
    setSuccess(false)
    setUploadedFile(null)
    setResponseData(null)
  }

  return { progress, loading, processing, error, success, uploadedFile, responseData, onFileSubmit, reset }
}

