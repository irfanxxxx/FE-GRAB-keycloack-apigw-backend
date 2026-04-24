/**
 * ╔═══════════════════════════════════════════════════════════════╗
 * ║ GENERIC DELETE PRESENTER HOOK                                ║
 * ║                                                               ║
 * ║ Reusable untuk SEMUA upload pages yang punya delete button   ║
 * ║                                                               ║
 * ║ Usage:                                                        ║
 * ║ const delete = useDeletePresenter(uploadService.deleteMaster)║
 * ║                                                               ║
 * ║ Keuntungan:                                                   ║
 * ║ ✅ 1 hook untuk semua upload pages                           ║
 * ║ ✅ Tidak ada code duplication                                ║
 * ║ ✅ Easy to maintain & extend                                 ║
 * ╚═══════════════════════════════════════════════════════════════╝
 */

import { useState } from 'react'

interface UseDeletePresenterReturn {
  deleting: boolean
  deleteError: string | null
  deleteSuccess: string | null
  deleteResponse: any | null
  showDeleteResponse: boolean
  onDeleteClicked: () => Promise<void>
  setShowDeleteResponse: (show: boolean) => void
}

/**
 * Generic delete presenter hook
 * @param deleteFn - Fungsi delete dari service (misal: uploadService.deleteMaster)
 * @returns Delete state & handlers
 */
export function useDeletePresenter(
  deleteFn: () => Promise<any>
): UseDeletePresenterReturn {
  const [deleting, setDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState<string | null>(null)
  const [deleteSuccess, setDeleteSuccess] = useState<string | null>(null)
  const [deleteResponse, setDeleteResponse] = useState<any | null>(null)
  const [showDeleteResponse, setShowDeleteResponse] = useState(true)

  // ✅ Handler untuk delete
  const onDeleteClicked = async () => {
    setShowDeleteResponse(true)
    setDeleteError(null)
    setDeleteSuccess(null)
    setDeleteResponse(null)
    setDeleting(true)

    try {
      const result = await deleteFn()
      setDeleteResponse(result)
      setDeleteSuccess(
        typeof result === 'string'
          ? result
          : result?.message || 'Data successfully deleted.'
      )
    } catch (err) {
      setDeleteError(err instanceof Error ? err.message : 'Failed to delete data.')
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
