export interface User {
  id: number
  username: string
  email?: string
  created_at?: string
}

export interface App {
  id: number
  name: string
  description?: string
  icon_url?: string
  url: string
  is_enabled: boolean
  sort_order: number
  category?: string
}

export interface Config {
  id: number
  key: string
  value: string
  type: string
  description?: string
}

export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
}
