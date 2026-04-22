import api from './api'
import { ENV } from '../config/env'

const UPLOAD_MASTER_CAT_DETAILS_URL = `${ENV.API_GRAB_BASE_URL}/upload/master_cat_details`
const UPLOAD_TIMEOUT_MS = 43200000

const uploadService = {
  async uploadFile(file: File, onProgress?: (percent: number) => void) {
    const formData = new FormData()
    formData.append('file', file)

    const { data } = await api.post('/upload', formData, {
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

    const { data } = await api.post(UPLOAD_MASTER_CAT_DETAILS_URL, formData, {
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

  async deleteMasterCatDetails() {
    const { data } = await api.delete(UPLOAD_MASTER_CAT_DETAILS_URL, {
      timeout: UPLOAD_TIMEOUT_MS,
    })
    return data
  },
}

export default uploadService

