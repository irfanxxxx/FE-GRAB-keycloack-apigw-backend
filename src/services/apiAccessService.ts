import api from './api'  // Gunakan instance api yang sudah ada untuk token auto-add

export interface ApiResponse {
  data: any  // Ganti dengan tipe data spesifik
}

export const apiAccessService = {
  async fetchData(endpoint: string): Promise<ApiResponse> {
    const response = await api.get(endpoint)
    return response.data
  },

  async postData(endpoint: string, payload: any): Promise<ApiResponse> {
    const response = await api.post(endpoint, payload)
    return response.data
  },
}