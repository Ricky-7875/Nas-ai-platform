import { api } from './api'
import { User, ApiResponse } from '../types'

interface LoginResponse {
  user: User
  token: string
}

export const authService = {
  login: async (username: string, password: string) => {
    return api.post<ApiResponse<LoginResponse>>('/auth/login', {
      username,
      password,
    })
  },

  logout: async () => {
    return api.post<ApiResponse<void>>('/auth/logout', {})
  },

  register: async (username: string, password: string, email?: string) => {
    return api.post<ApiResponse<User>>('/auth/register', {
      username,
      password,
      email,
    })
  },

  getCurrentUser: async () => {
    return api.get<ApiResponse<User>>('/auth/me')
  },
}
