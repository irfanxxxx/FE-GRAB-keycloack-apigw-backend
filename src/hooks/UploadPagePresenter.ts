import { useEffect, useState } from 'react'
import { useUploadPresenter } from './useUploadPresenter'
import { useDeletePresenter } from './useDeletePresenterGeneric'
import { useTablePresenter } from './useTablePresenter'

type UploadPagePresenterProps = {
  uploadFn: (file: File) => Promise<any>
  deleteFn: () => Promise<any>
  tableFn: (...args: any[]) => Promise<any>
}

export const useUploadPagePresenter = ({
  uploadFn,
  deleteFn,
  tableFn,
}: UploadPagePresenterProps) => {
  /* =============================
     UPLOAD
  ============================= */
  const {
    progress,
    loading,
    processing,
    error,
    success,
    uploadedFile,
    responseData,
    onFileSubmit,
  } = useUploadPresenter({
    uploadFn,
  })

  /* =============================
     DELETE
  ============================= */
  const {
    deleting,
    deleteError,
    deleteSuccess,
    deleteResponse,
    showDeleteResponse,
    onDeleteClicked,
    setShowDeleteResponse,
  } = useDeletePresenter(deleteFn)

  /* =============================
     TABLE
  ============================= */
  const {
    tableData,
    tableLoading,
    tableError,
    currentPage,
    pageSize,
    totalItems,
    totalPages,
    isLastPage,
    onPageChange,
    onPageSizeChange,
    onRefresh,
  } = useTablePresenter(tableFn)

  /* =============================
     LOCAL UI STATE
  ============================= */
  const [showUploadResponse, setShowUploadResponse] = useState(true)

  /* =============================
     HANDLER
  ============================= */
  const handleFileSubmit = async (file: File) => {
    setShowUploadResponse(true)
    await onFileSubmit(file)
  }

  /* =============================
     SIDE EFFECT
  ============================= */
  useEffect(() => {
    if (deleteSuccess || success) {
      onRefresh()
    }
  }, [deleteSuccess, success])

  return {
    progress,
    loading,
    processing,
    error,
    success,
    uploadedFile,
    responseData,
    handleFileSubmit,

    deleting,
    deleteError,
    deleteSuccess,
    deleteResponse,
    showDeleteResponse,
    onDeleteClicked,
    setShowDeleteResponse,

    tableData,
    tableLoading,
    tableError,
    currentPage,
    pageSize,
    totalItems,
    totalPages,
    isLastPage,
    onPageChange,
    onPageSizeChange,
    onRefresh,

    showUploadResponse,
    setShowUploadResponse,
  }
}


// import uploadService from '../services/uploadServiceHappyFresh'
// import { useUploadPagePresenter } from './useUploadPagePresenter'

// export const useHappyFreshPresenter = () => {
//   return useUploadPagePresenter({
//     uploadFn: uploadService.uploadMasterCatFile,
//     deleteFn: uploadService.deleteMaster,
//     tableFn: uploadService.getHappyfresh,
//   })
// }


// import uploadService from '../services/uploadServiceMasterCat2'
// import { useUploadPagePresenter } from './useUploadPagePresenter'

// export const useMasterCat2Presenter = () => {
//   return useUploadPagePresenter({
//     uploadFn: uploadService.uploadMasterCatFile,
//     deleteFn: uploadService.deleteMaster,
//     tableFn: uploadService.getMasterCat2,
//   })
// }

// import uploadService from '../services/uploadServiceMasterCatDetails'
// import { useUploadPagePresenter } from './useUploadPagePresenter'

// export const useMasterCatDetailsPresenter = () => {
//   return useUploadPagePresenter({
//     uploadFn: uploadService.uploadMasterCatFile,
//     deleteFn: uploadService.deleteMaster,
//     tableFn: uploadService.getMasterCatDetails,
//   })
// }