// import { useEffect, useState } from 'react'

// // Import presenter kecil (existing)
// import { useUploadPresenter } from './useUploadPresenter'
// import { useDeletePresenter } from './useDeletePresenterGeneric'
// import { useTablePresenter } from './useTablePresenter'

// // Import service
// import uploadService from '../services/uploadServiceHappyFresh.ts'

// export const useHappyFreshPresenter = () => {
//   /* =============================
//      UPLOAD
//   ============================= */
//   const {
//     progress,
//     loading,
//     processing,
//     error,
//     success,
//     uploadedFile,
//     responseData,
//     onFileSubmit,
//   } = useUploadPresenter({
//     uploadFn: uploadService.uploadMasterCatFile,
//   })

//   /* =============================
//      DELETE
//   ============================= */
//   const {
//     deleting,
//     deleteError,
//     deleteSuccess,
//     deleteResponse, 
//     showDeleteResponse,
//     onDeleteClicked,
//     setShowDeleteResponse, 
//   } = useDeletePresenter(uploadService.deleteMaster)

//   /* =============================
//      TABLE
//   ============================= */
//   const {
//     tableData,
//     tableLoading,
//     tableError,
//     currentPage,
//     pageSize,
//     totalItems,
//     totalPages,
//     isLastPage,
//     onPageChange,
//     onPageSizeChange,
//     onRefresh,
//   } = useTablePresenter(uploadService.getHappyfresh)

//   /* =============================
//      LOCAL UI STATE
//   ============================= */
//   const [showUploadResponse, setShowUploadResponse] = useState(true)

//   /* =============================
//      HANDLER
//   ============================= */
//   const handleFileSubmit = async (file: File) => {
//     setShowUploadResponse(true)
//     await onFileSubmit(file)
//   }

//   /* =============================
//      SIDE EFFECT
//   ============================= */
//   useEffect(() => {
//     if (deleteSuccess || success) {
//       onRefresh()
//     }
//   }, [deleteSuccess, success])

//   return {
//     /* Upload */
//     progress,
//     loading,
//     processing,
//     error,
//     success,
//     uploadedFile,
//     responseData,
//     handleFileSubmit,

//     /* Delete */
//     deleting,
//     deleteError,
//     deleteSuccess,
//     deleteResponse,
//     showDeleteResponse,
//     onDeleteClicked,
//     setShowDeleteResponse,

//     /* Table */
//     tableData,
//     tableLoading,
//     tableError,
//     currentPage,
//     pageSize,
//     totalItems,
//     totalPages,
//     isLastPage,
//     onPageChange,
//     onPageSizeChange,
//     onRefresh,

//     /* UI state */
//     showUploadResponse,
//     setShowUploadResponse,
//   }
// }

import uploadService from '../services/uploadServiceHappyFresh'
import { useUploadPagePresenter } from './UploadPagePresenter'

export const useHappyFreshPresenter = () => {
  return useUploadPagePresenter({
    uploadFn: uploadService.uploadMasterCatFile,
    deleteFn: uploadService.deleteMaster,
    tableFn: uploadService.getHappyfresh,
  })
}