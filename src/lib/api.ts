import axios from 'axios'
import type {AxiosError, InternalAxiosRequestConfig} from 'axios';

import { authClient } from '@/features/auth/lib/auth-client'
import { useAuthStore } from '@/features/auth/stores/auth-store'
import { isPublicRoute } from '@/features/auth/lib/auth-helpers'

const api = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use((config) => {
  useAuthStore.getState().updateLastActivity()

  const token = useAuthStore.getState().accessToken

  if (token) {
    config.headers['Authorization'] = `Bearer ${token}`
  }

  if (
    ['POST', 'PUT', 'DELETE', 'PATCH'].includes(
      config.method?.toUpperCase() || '',
    )
  ) {
    const csrfToken = document
      .querySelector('meta[name="csrf-token"]')
      ?.getAttribute('content')
    if (csrfToken) {
      config.headers['X-CSRF-Token'] = csrfToken
    }
  }

  return config
})

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & {
      _retry: boolean
    }

    if (
      originalRequest.url?.includes('/auth/refresh') ||
      originalRequest.url?.includes('/auth/login')
    ) {
      useAuthStore.getState().reset()
      return Promise.reject(error)
    }

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true

      try {
        let refreshPromise = useAuthStore.getState().refreshPromise

        if (!refreshPromise) {
          refreshPromise = authClient
            .post('/refresh', null, { withCredentials: true })
            .then((response) => {
              const { accessToken, user } = response.data.data
              useAuthStore.getState().setAccessToken(accessToken)
              useAuthStore.getState().setUser(user)
              return accessToken
            })

          useAuthStore.getState().setRefreshPromise(refreshPromise)
        }

        const newToken = await refreshPromise

        useAuthStore.getState().setRefreshPromise(null)

        if (!newToken) {
          throw new Error('No token received')
        }

        originalRequest.headers['Authorization'] = `Bearer ${newToken}`
        return api(originalRequest)
      } catch (refreshError) {
        useAuthStore.getState().setRefreshPromise(null)
        useAuthStore.getState().reset()

        const currentPath = window.location.pathname

        if (!isPublicRoute(currentPath)) {
          // Use window.location as a fallback since router isn't available in interceptors
          // This will cause a page refresh, but only on auth failure
          window.location.href = `/sign-in?from=${encodeURIComponent(currentPath)}`
        }

        return Promise.reject(refreshError)
      }
    }

    if (shouldRetryRequest(error, originalRequest)) {
      return retryRequest(originalRequest)
    }

    return Promise.reject(error)
  },
)

const shouldRetryRequest = (
  error: AxiosError,
  originalRequest: InternalAxiosRequestConfig & {
    _retry?: boolean
    _retryCount?: number
  },
): boolean => {
  const maxRetries = 3
  const retryCount = originalRequest._retryCount || 0

  if (retryCount >= maxRetries) {
    return false
  }

  if (
    originalRequest.url?.includes('/auth/') ||
    originalRequest.url?.includes('/logout')
  ) {
    return false
  }

  if (!error.response) {
    return true
  }

  const retryableStatusCodes = [408, 429, 500, 502, 503, 504]
  if (
    error.response.status &&
    retryableStatusCodes.includes(error.response.status)
  ) {
    return true
  }

  return false
}

const retryRequest = async (
  originalRequest: InternalAxiosRequestConfig & { _retryCount?: number },
): Promise<any> => {
  const retryCount = (originalRequest._retryCount || 0) + 1
  originalRequest._retryCount = retryCount

  const delay = Math.min(1000 * Math.pow(2, retryCount - 1), 4000)

  await new Promise((resolve) => setTimeout(resolve, delay))

  return api(originalRequest)
}

export default api
