import api from './api' 

export interface ApiResponse {
  data: any  // Change this to a more specific type based on your API response structure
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