import axios, { AxiosInstance } from 'axios'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api'

let apiClient: AxiosInstance | null = null

export function getApiClient(): AxiosInstance {
  if (!apiClient) {
    apiClient = axios.create({
      baseURL: API_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    })

    // Add token to requests if available
    apiClient.interceptors.request.use((config) => {
      if (typeof window !== 'undefined') {
        const token = localStorage.getItem('authToken')
        if (token) {
          config.headers.Authorization = `Bearer ${token}`
        }
      }
      return config
    })
  }

  return apiClient
}

// Asset API
export const assetApi = {
  getAll: (page = 1, limit = 10, categoryId?: string, search?: string) =>
    getApiClient().get('/assets', {
      params: { page, limit, categoryId, search },
    }),
  getOne: (id: string) => getApiClient().get(`/assets/${id}`),
  create: (data: any) => getApiClient().post('/assets', data),
  update: (id: string, data: any) => getApiClient().patch(`/assets/${id}`, data),
  delete: (id: string) => getApiClient().delete(`/assets/${id}`),
  search: (query: string) => getApiClient().get(`/assets/search/${query}`),
  incrementDownloads: (id: string) => getApiClient().post(`/assets/${id}/download`),
  rate: (id: string, rating: number) =>
    getApiClient().post(`/assets/${id}/rate`, { rating }),
}

// Category API
export const categoryApi = {
  getAll: () => getApiClient().get('/categories'),
  getOne: (id: string) => getApiClient().get(`/categories/${id}`),
  create: (data: any) => getApiClient().post('/categories', data),
  update: (id: string, data: any) => getApiClient().patch(`/categories/${id}`, data),
  delete: (id: string) => getApiClient().delete(`/categories/${id}`),
}

// Tag API
export const tagApi = {
  getAll: () => getApiClient().get('/tags'),
  getOne: (id: string) => getApiClient().get(`/tags/${id}`),
  create: (data: any) => getApiClient().post('/tags', data),
  update: (id: string, data: any) => getApiClient().patch(`/tags/${id}`, data),
  delete: (id: string) => getApiClient().delete(`/tags/${id}`),
}

// Auth API
export const authApi = {
  register: (data: any) => getApiClient().post('/auth/register', data),
  login: (data: any) => getApiClient().post('/auth/login', data),
  getProfile: () => getApiClient().get('/auth/profile'),
}
