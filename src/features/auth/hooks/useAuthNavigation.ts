import { useRouter } from '@tanstack/react-router'

import { getRedirectPath } from '../utils/helpers'

export const useAuthNavigation = () => {
  const router = useRouter()

  const navigateWithRedirect = (defaultPath = '/') => {
    const from = (router.state.location.search as any).from
    const redirectPath = getRedirectPath(from) || defaultPath
    router.navigate({
      to: redirectPath,
    })
  }

  const navigateToLogin = (preserveCurrentPath = true) => {
    const currentPath = router.state.location.pathname

    if (
      !['/sign-in', '/sign-up', '/reset-password', '/unauthorized'].some(
        (path) => currentPath.startsWith(path),
      )
    ) {
      router.navigate({
        to: '/sign-in',
        search: preserveCurrentPath ? { from: currentPath } : undefined,
      })
    }
  }

  return { navigateWithRedirect, navigateToLogin }
}
