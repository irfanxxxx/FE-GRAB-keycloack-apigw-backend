import api from './api'
import { ENV } from '../config/env'
import type { MasterCatWeight } from '../models/MasterCatWeight'
  import type { PageResponse } from '../models/PageResponse'

const UPLOAD_api = `${ENV.API_GRAB_BASE_URL}/upload/mastercatweight`
const UPLOAD_TIMEOUT_MS = 43200000

const uploadServiceMasterCatweight = {
  async uploadFile(file: File, onProgress?: (percent: number) => void) {
    const formData = new FormData()
    formData.append('file', file)

    const { data } = await api.post(UPLOAD_api, formData, {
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

    const { data } = await api.post(UPLOAD_api, formData, {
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
    const { data } = await api.delete(UPLOAD_api, {
      timeout: UPLOAD_TIMEOUT_MS,
    })
    return data
  },
  // async getMasterCatWeight(page: number = 1, size: number = 5) {
  //   const zeroBasedPage = page - 1
  //   const { data } = await api.get(`${UPLOAD_api}?page=${zeroBasedPage}&size=${size}`, {
  //     timeout: UPLOAD_TIMEOUT_MS,
  //   })
  //   return data
  // },

  // import type { MasterCat } from '../models/masterCat'
  // import type { PageResponse } from '../models/PageResponse'
  async getMasterCatWeight(
    page: number = 1,
    size: number = 5
  ): Promise<PageResponse<MasterCatWeight>> {
    const zeroBasedPage = page - 1
    const { data } = await api.get(
      `${UPLOAD_api}?page=${zeroBasedPage}&size=${size}`,
      { timeout: UPLOAD_TIMEOUT_MS }
    )
    return data
  },
}

export default uploadServiceMasterCatweight

