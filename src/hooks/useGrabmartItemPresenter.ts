import uploadService from '../services/uploadServiceGrabMartItem.ts'
import { useUploadPagePresenter } from './UploadPagePresenter'
export const useGrabmartItemPresenter = () => {
  return useUploadPagePresenter({
    uploadFn: uploadService.uploadMasterCatFile,
    deleteFn: uploadService.deleteMaster,
    tableFn: uploadService.getGrabMartItems,
  })
} 