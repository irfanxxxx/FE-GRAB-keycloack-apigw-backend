import api from './api'
import { ENV } from '../config/env'
import type { MasterCatDetails } from '../models/MasterCatDetails'
  import type { PageResponse } from '../models/PageResponse'
const UPLOAD_MASTER_URL = `${ENV.API_GRAB_BASE_URL}/upload/master_cat_details`
const UPLOAD_TIMEOUT_MS = 43200000

const uploadServiceMasterCatDetails = {
  async uploadFile(file: File, onProgress?: (percent: number) => void) {
    const formData = new FormData()
    formData.append('file', file)

    const { data } = await api.post(UPLOAD_MASTER_URL, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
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

    const { data } = await api.post(UPLOAD_MASTER_URL, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
      timeout: UPLOAD_TIMEOUT_MS,
      onUploadProgress: (e) => {
        if (e.total) {
          onProgress?.(Math.round((e.loaded * 100) / e.total))
        }
      },
    })
    return data
  },

  async deleteMaster() {
    const { data } = await api.delete(UPLOAD_MASTER_URL, {
      timeout: UPLOAD_TIMEOUT_MS,
    })
    return data
  },
//  async getMasterCatDetails(page: number = 1, size: number = 5) {
//     const zeroBasedPage = page - 1
//     const { data } = await api.get(`${UPLOAD_MASTER_URL}?page=${zeroBasedPage}&size=${size}`, {
//       timeout: UPLOAD_TIMEOUT_MS,
//     })
//     return data
//   },


  async getMasterCatDetails(
    page: number = 1,
    size: number = 5
  ): Promise<PageResponse<MasterCatDetails>> {
    const zeroBasedPage = page - 1
    const { data } = await api.get(
      `${UPLOAD_MASTER_URL}?page=${zeroBasedPage}&size=${size}`,
      { timeout: UPLOAD_TIMEOUT_MS }
    )
    return data
  },
  
}

export default uploadServiceMasterCatDetails

