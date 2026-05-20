import api from './api'
import { ENV } from '../config/env'
import type { HappyFresh } from '../models/HappyFresh'
import type { PageResponse } from '../models/PageResponse'

const UPLOAD_api = `${ENV.API_GRAB_BASE_URL}/upload/happyfresh`

const uploadServiceHappyFresh = {
  async uploadFile(file: File, onProgress?: (percent: number) => void) {
    const formData = new FormData()
    formData.append('file', file)

    const { data } = await api.post(UPLOAD_api, formData, {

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



  async getHappyfresh(
    page: number = 1,
    size: number = 5
  ): Promise<PageResponse<HappyFresh>> {
    const zeroBasedPage = page - 1
    const { data } = await api.get(
      `${UPLOAD_api}?page=${zeroBasedPage}&size=${size}`,
    )
    return data
  },
}

export default uploadServiceHappyFresh

