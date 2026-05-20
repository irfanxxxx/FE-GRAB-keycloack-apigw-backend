import uploadService from '../services/uploadServiceMasterCatDetails.ts'
import { useUploadPagePresenter } from './UploadPagePresenter'
export const useMasterCatDetailsPresenter = () => {
  return useUploadPagePresenter({
    uploadFn: uploadService.uploadMasterCatFile,
    deleteFn: uploadService.deleteMaster,
    tableFn: uploadService.getMasterCatDetails,
  })
}