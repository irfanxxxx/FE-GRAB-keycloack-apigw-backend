import uploadService from '../services/MasterCatWeightService.ts'
import { useUploadPagePresenter } from './UploadPagePresenter'
export const useMasterCatWeightPresenter = () => {
  return useUploadPagePresenter({
    uploadFn: uploadService.uploadMasterCatFile,
    deleteFn: uploadService.deleteMaster,
    tableFn: uploadService.getMasterCatWeight,
  })
}