import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { immer } from 'zustand/middleware/immer'
import { AUTH_STORAGE_KEYS } from '../constants/auth-storage-keys'
import type { AuthTokens, User } from '../types/auth'

interface AuthState {
  user: User | null
  tokens: AuthTokens | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
}

interface AuthActions {
  login: (user: User, tokens: AuthTokens) => void
  logout: () => void
  reset: () => void
  updateUser: (user: Partial<User>) => void
  updateTokens: (tokens: AuthTokens) => void
  setAccessToken: (accessToken: string) => void

  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
  clearError: () => void

  checkAuthStatus: () => boolean
  isTokenExpired: () => boolean
}

interface AuthGetters {
  accessToken: string | null
  refreshToken: string | null
}

type AuthStore = AuthState & AuthActions & AuthGetters

export const useAuthStore = create<AuthStore>()(
  persist(
    immer((set, get) => ({
      user: null,
      tokens: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      login: (user: User, tokens: AuthTokens) => {
        set((state) => {
          state.user = user
          state.tokens = tokens
          state.isAuthenticated = true
          state.error = null
        })
      },

      logout: () => {
        set((state) => {
          state.user = null
          state.tokens = null
          state.isAuthenticated = false
          state.error = null
        })

        localStorage.removeItem(AUTH_STORAGE_KEYS.REMEMBER_ME)
        localStorage.removeItem(AUTH_STORAGE_KEYS.TEMP_EMAIL)
      },

      reset: () => {
        set((state) => {
          state.user = null
          state.tokens = null
          state.isAuthenticated = false
          state.error = null
        })

        localStorage.removeItem(AUTH_STORAGE_KEYS.REMEMBER_ME)
        localStorage.removeItem(AUTH_STORAGE_KEYS.TEMP_EMAIL)
      },

      setAccessToken: (accessToken: string) => {
        set((state) => {
          if (state.tokens) {
            state.tokens = {
              ...state.tokens,
              accessToken,
              expiresIn: Date.now() + 15 * 60 * 1000,
            }
          }
        })
      },

      updateUser: (userData: Partial<User>) => {
        set((state) => {
          if (state.user) {
            state.user = { ...state.user, ...userData }
          }
        })
      },

      updateTokens: (tokens: AuthTokens) => {
        set((state) => {
          state.tokens = tokens
        })
      },

      setLoading: (loading: boolean) => {
        set((state) => {
          state.isLoading = loading
        })
      },

      setError: (error: string | null) => {
        set((state) => {
          state.error = error
        })
      },

      clearError: () => {
        set((state) => {
          state.error = null
        })
      },

      checkAuthStatus: () => {
        const state = get()
        return !!(state.user && state.tokens && !state.isTokenExpired())
      },

      isTokenExpired: () => {
        const state = get()
        if (!state.tokens) return true

        const now = Date.now()
        const tokenExp = state.tokens.expiresIn * 1000

        return now >= tokenExp
      },

      get accessToken() {
        return get().tokens?.accessToken || null
      },

      get refreshToken() {
        return get().tokens?.refreshToken || null
      },
    })),
    {
      name: AUTH_STORAGE_KEYS.AUTH_STORE,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        user: state.user,
        tokens: state.tokens,
        isAuthenticated: state.isAuthenticated,
      }),
      version: 1,
    },
  ),
)
