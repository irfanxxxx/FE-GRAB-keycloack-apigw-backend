/**
 * PRESENTER HOOK untuk Delete Logic
 * Ikuti Pattern 3: Hook berisi semua logic, component hanya UI
 * 
 * Return value:
 * - deleting: boolean (apakah sedang delete)
 * - deleteError: string | null (error message)
 * - deleteSuccess: string | null (success message)
 * - deleteResponse: any | null (response dari API)
 * - showDeleteResponse: boolean (untuk toggle response box)
 * - onDeleteClicked: function (handle delete button click)
 * - setShowDeleteResponse: function (toggle response visibility)
 */

import { useState } from 'react'
import uploadService from '../services/uploadServiceMasterCat2'

interface UseDeletePresenterReturn {
  deleting: boolean
  deleteError: string | null
  deleteSuccess: string | null
  deleteResponse: any | null
  showDeleteResponse: boolean
  onDeleteClicked: () => Promise<void>
  setShowDeleteResponse: (show: boolean) => void
}

export function useDeletePresenter(): UseDeletePresenterReturn {
  const [deleting, setDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState<string | null>(null)
  const [deleteSuccess, setDeleteSuccess] = useState<string | null>(null)
  const [deleteResponse, setDeleteResponse] = useState<any | null>(null)
  const [showDeleteResponse, setShowDeleteResponse] = useState(true)

  const onDeleteClicked = async () => {
    setShowDeleteResponse(true)
    setDeleteError(null)
    setDeleteSuccess(null)
    setDeleteResponse(null)
    setDeleting(true)

    try {
      const result = await uploadService.deleteMaster()
      setDeleteResponse(result)
      setDeleteSuccess(
        typeof result === 'string'
          ? result
          : result?.message || 'Mastercat details successfully deleted.'
      )
    } catch (err) {
      setDeleteError(err instanceof Error ? err.message : 'Failed to delete mastercat details.')
    } finally {
      setDeleting(false)
    }
  }

  return {
    deleting,
    deleteError,
    deleteSuccess,
    deleteResponse,
    showDeleteResponse,
    onDeleteClicked,
    setShowDeleteResponse,
  }
}
