import api from './api'
import { ENV } from '../config/env'
import type { MasterCat2 } from '../models/MasterCat2'
import type { PageResponse } from '../models/PageResponse'


const UPLOAD_api = `${ENV.API_GRAB_BASE_URL}/upload/mastercat2csv`
const uploadServiceMasterCat2 = {
  async uploadFile(file: File, onProgress?: (percent: number) => void) {
    const formData = new FormData()
    formData.append('file', file)
    const { data } = await api.post(UPLOAD_api, formData, {
      headers: { 
        'Content-Type': 'multipart/form-data',
       },
      onUploadProgress: (e) => {
        if (e.total) {
          onProgress?.(Math.round((e.loaded * 100) / e.total))
        }
      },
    })
    return data
  },

  async uploadMasterCatFile(file: File, onProgress?: (percent: number) => void) {
    const formData = new FormData()
    formData.append('file', file)
    const { data } = await api.post(UPLOAD_api, formData, {
      headers: {
         'Content-Type': 'multipart/form-data',
      },
      onUploadProgress: (e) => {
        if (e.total) {
          onProgress?.(Math.round((e.loaded * 100) / e.total))
        }
      },
    })
    return data
  },

  async deleteMaster() {
    const { data } = await api.delete(UPLOAD_api, {
  })
  return data
  },

async getMasterCat2(
  page: number = 1,
  size: number = 5
): Promise<PageResponse<MasterCat2>> {

  
  // const token = useAuthStore.getState().token
  // console.log('[SERVICE DEBUG]', token)

  const zeroBasedPage = page - 1
  const { data } = await api.get(
    `${UPLOAD_api}?page=${zeroBasedPage}&size=${size}`,
  
  )
  return data;
},
}
export default uploadServiceMasterCat2

