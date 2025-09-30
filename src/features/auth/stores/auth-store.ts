import { create } from 'zustand'
import { createJSONStorage, devtools, persist  } from 'zustand/middleware'
import { immer } from 'zustand/middleware/immer'

import type { Role, User } from '../types'

type State = {
  user: User | null
  isAuthenticated: boolean
  accessToken: string | null
  isLoading: boolean
  lastActivity: number
  sessionTimeout: number
  showAppLoadingScreen: boolean
  refreshPromise: Promise<any> | null
}

type Actions = {
  setUser: (user: User | null) => void
  setIsLoading: (isLoading: boolean) => void

  hasPermission: (permission: string) => boolean
  hasAnyPermission: (permissions: Array<string>) => boolean
  hasWildcardPermission: (permission: string) => boolean

  hasRole: (role: Role) => boolean
  hasAnyRole: (roles: Array<Role>) => boolean

  setAccessToken: (accessToken: string | null) => void
  setRefreshPromise: (promise: Promise<any> | null) => void
  updateLastActivity: () => void
  checkSessionTimeout: () => boolean
  setShowAppLoadingScreen: (showAppLoadingScreen: boolean) => void
  reset: () => void

  isUserLoaded: () => boolean
  getSessionTimeLeft: () => number
}

export type AuthStore = State & Actions

const initialState: State = {
  user: null,
  accessToken: null,
  isAuthenticated: false,
  isLoading: false,
  lastActivity: Date.now(),
  sessionTimeout: 30,
  showAppLoadingScreen: true,
  refreshPromise: null,
}

export const useAuthStore = create(
  devtools(
    persist(
      immer<AuthStore>((set, get) => ({
        ...initialState,

        setUser: (user) => set({ user, isAuthenticated: !!user }),

        setIsLoading: (isLoading) => set({ isLoading }),

        hasPermission: (permission) => {
          const userPermissions = get().user?.permissions

          if (!userPermissions || !permission) {
            return false
          }
          if (userPermissions.includes('*')) {
            return true
          }

          if (userPermissions.includes(permission)) {
            return true
          }

          return get().hasWildcardPermission(permission)
        },

        hasWildcardPermission: (permission) => {
          const userPermissions = get().user?.permissions

          if (!userPermissions || !userPermissions.length) {
            return false
          }

          const parts = permission.split('.')

          // Build all possible parent wildcard patterns
          for (let i = 1; i <= parts.length; i++) {
            const parentPath = parts.slice(0, i).join('.')
            const wildcardPattern = `${parentPath}.*`

            if (userPermissions.includes(wildcardPattern)) {
              return true
            }
          }

          return false
        },

        hasAnyPermission: (permissions) => {
          if (!permissions || !permissions.length) {
            return false
          }
          return permissions.some((permission) =>
            get().hasPermission(permission),
          )
        },

        hasRole: (role) => {
          if (!role || !get().user?.role) {
            return false
          }

          return get().user?.role === role
        },

        hasAnyRole: (roles) => {
          if (!roles || !roles.length) {
            return false
          }
          return roles.some((role) => get().hasRole(role))
        },

        setAccessToken: (accessToken) =>
          set({
            accessToken,
            isAuthenticated: !!accessToken,
            lastActivity: Date.now(),
          }),

        setRefreshPromise: (promise) => set({ refreshPromise: promise }),

        updateLastActivity: () => set({ lastActivity: Date.now() }),

        checkSessionTimeout: () => {
          const { lastActivity, sessionTimeout, isAuthenticated } = get()
          if (!isAuthenticated) return false

          const now = Date.now()
          const timeoutMs = sessionTimeout * 60 * 1000

          if (now - lastActivity > timeoutMs) {
            get().reset()
            return true
          }

          return false
        },

        setShowAppLoadingScreen: (showAppLoadingScreen) =>
          set({ showAppLoadingScreen }),

        reset: () => {
          set({
            ...initialState,
            lastActivity: Date.now(),
            showAppLoadingScreen: false,
          })
        },

        isUserLoaded: () => {
          const { isAuthenticated, user } = get()
          return isAuthenticated && user !== null
        },

        getSessionTimeLeft: () => {
          const { lastActivity, sessionTimeout, isAuthenticated } = get()

          if (!isAuthenticated) {
            return 0
          }

          const now = Date.now()
          const timeoutMs = sessionTimeout * 60 * 1000
          const elapsed = now - lastActivity

          return Math.max(0, timeoutMs - elapsed)
        },
      })),
      {
        name: 'auth-store',
        storage: createJSONStorage(() => localStorage),
        partialize: (state) => ({
          lastActivity: state.lastActivity,
          sessionTimeout: state.sessionTimeout,
        }),
      },
    ),
    { name: 'auth-store' },
  ),
)
