import { useRouter } from '@tanstack/react-router'
import { useEffect, useState } from 'react'

import { useAuthStore } from '../stores'
import { createRedirectUrl, isPublicRoute } from '../utils/helpers'

export const useSessionMonitor = () => {
  const router = useRouter()
  const [timeLeft, setTimeLeft] = useState(0)
  const [isWarningShown, setIsWarningShown] = useState(false)

  useEffect(() => {
    const checkSession = () => {
      const store = useAuthStore.getState()

      if (!store.isAuthenticated || !store.accessToken) {
        setTimeLeft(0)
        setIsWarningShown(false)
        return
      }

      const remaining = store.getSessionTimeLeft()
      setTimeLeft(remaining)

      const warningThreshold = 5 * 60 * 1000 // 5 minutes
      if (remaining <= warningThreshold && !isWarningShown) {
        setIsWarningShown(true)

        // TODO: Show warning to user
      }

      if (store.checkSessionTimeout()) {
        const currentPath = window.location.pathname

        if (!isPublicRoute(currentPath)) {
          router.navigate({ to: '/sign-in' })
        }
      }
    }

    const interval = setInterval(checkSession, 30000)
    checkSession()

    return () => {
      clearInterval(interval)
    }
  }, [router, isWarningShown])

  const formatTimeLeft = (ms: number) => {
    const minutes = Math.floor(ms / (1000 * 60))
    const seconds = Math.floor((ms % (1000 * 60)) / 1000)
    return `${minutes}:${seconds.toString().padStart(2, '0')}`
  }

  const extendSession = () => {
    useAuthStore.getState().updateLastActivity()
    setIsWarningShown(false)
  }

  return {
    timeLeft,
    formattedTimeLeft: formatTimeLeft(timeLeft),
    isExpiringSoon: timeLeft > 0 && timeLeft <= 5 * 60 * 1000,
    extendSession,
  }
}
