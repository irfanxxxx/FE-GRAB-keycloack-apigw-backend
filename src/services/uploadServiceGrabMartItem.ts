import api from './api'
import { ENV } from '../config/env'
import type { GrabMartItem } from '../models/GrabMartItem'
import type { PageResponse } from '../models/PageResponse'

const UPLOAD_api = `${ENV.API_GRAB_BASE_URL}/upload/grabmart_item`

const uploadServiceGrabMartItem = {//grabmaryitemservice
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
        'Content-Type': 'multipart/form-data' },
      onUploadProgress: (e) => {
        if (e.total) {
          onProgress?.(Math.round((e.loaded * 100) / e.total))
        }
      },
    })
    return data
  },

  async deleteMaster() {
    const { data } = await api.delete(UPLOAD_api,)
    return data
  },
  async getGrabMartItems(
    page: number = 1,
    size: number = 5
  ): Promise<PageResponse<GrabMartItem>> {
    const zeroBasedPage = page - 1
    const { data } = await api.get(
      `${UPLOAD_api}?page=${zeroBasedPage}&size=${size}`)
    return data
  },
}

export default uploadServiceGrabMartItem

