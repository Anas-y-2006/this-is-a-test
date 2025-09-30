import { redirect } from '@tanstack/react-router'

import { useAuthStore } from '../stores'
import type { Role } from '../types'

export const requireAuth = () => {
  const store = useAuthStore.getState()

  if (!store.isAuthenticated || !store.accessToken) {
    throw redirect({ to: '/sign-in' })
  }

  if (!store.user) {
    console.warn('User authenticated but no user object found, resetting auth')
    store.reset()
    throw redirect({ to: '/sign-in' })
  }

  return { user: store.user, loading: false }
}

export const requirePermission = (permission: string) => {
  const store = useAuthStore.getState()

  if (!store.isAuthenticated || !store.accessToken) {
    throw redirect({ to: '/sign-in' })
  }

  if (!store.hasPermission(permission)) {
    throw redirect({ to: '/unauthorized' })
  }

  return { user: store.user, loading: false }
}

export const requireAllPermissions = (permissions: Array<string>) => {
  const store = useAuthStore.getState()

  if (!store.isAuthenticated || !store.accessToken) {
    throw redirect({ to: '/sign-in' })
  }

  const hasAllPermissions = permissions.every((permission) =>
    store.hasPermission(permission),
  )

  if (!hasAllPermissions) {
    throw redirect({ to: '/unauthorized' })
  }

  return { user: store.user, loading: false }
}

export const requireAnyPermission = (permissions: Array<string>) => {
  const store = useAuthStore.getState()

  if (!store.isAuthenticated || !store.accessToken) {
    throw redirect({ to: '/sign-in' })
  }

  if (!store.hasAnyPermission(permissions)) {
    throw redirect({ to: '/unauthorized' })
  }

  return { user: store.user, loading: false }
}

export const requireRole = (role: Role) => {
  const store = useAuthStore.getState()

  if (!store.isAuthenticated || !store.accessToken) {
    throw redirect({ to: '/sign-in' })
  }

  if (!store.hasRole(role)) {
    throw redirect({ to: '/unauthorized' })
  }

  return { user: store.user, loading: false }
}

export const requireAnyRole = (roles: Array<Role>) => {
  const store = useAuthStore.getState()

  if (!store.isAuthenticated || !store.accessToken) {
    throw redirect({ to: '/sign-in' })
  }

  if (!store.hasAnyRole(roles)) {
    throw redirect({ to: '/unauthorized' })
  }

  return { user: store.user, loading: false }
}

export const requireGuest = () => {
  const store = useAuthStore.getState()

  if (store.isAuthenticated && store.accessToken) {
    throw redirect({
      to: '/',
    })
  }

  return {}
}
