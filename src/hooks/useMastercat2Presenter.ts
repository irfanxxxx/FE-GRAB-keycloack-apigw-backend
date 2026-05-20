import uploadService from '../services/MasterCat2Service.ts'
import { useUploadPagePresenter } from './UploadPagePresenter'
export const useMasterCat2Presenter = () => {
  return useUploadPagePresenter({
    uploadFn: uploadService.uploadMasterCatFile,
    deleteFn: uploadService.deleteMaster,
    tableFn: uploadService.getMasterCat2,
  })
}