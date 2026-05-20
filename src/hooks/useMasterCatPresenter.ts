import uploadService from '../services/uploadServiceMasterCat.ts'
import { useUploadPagePresenter } from './UploadPagePresenter'
export const useMasterCatPresenter = () => {
  return useUploadPagePresenter({
    uploadFn: uploadService.uploadMasterCatFile,
    deleteFn: uploadService.deleteMaster,
    tableFn: uploadService.getMastercat,
  })
}