import axios from 'axios'
import { API_BASE_URL } from '../config/api.config'
import { getToken } from './storage'

export const api = axios.create({
  baseURL: `${API_BASE_URL}/api/v1`
})

api.interceptors.request.use((config) => {
  const token = getToken()
  if (token) {
    config.headers = config.headers || {}
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})
