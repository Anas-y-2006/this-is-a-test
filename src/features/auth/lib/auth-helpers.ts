import { PUBLIC_ROUTES } from '../constants'

export const getRedirectPath = (from: string | undefined): string => {
  if (!from) {
    return '/'
  }

  try {
    return from.startsWith('%') ? decodeURIComponent(from) : from
  } catch (e) {
    return '/'
  }
}

export const createRedirectUrl = (to: string, from?: string) => {
  const redirectPath =
    from && (from.startsWith('%') ? from : encodeURIComponent(from))

  return {
    to,
    search: from
      ? {
          from: redirectPath,
        }
      : undefined,
  }
}

export const isPublicRoute = (path: string): boolean => {
  return PUBLIC_ROUTES.some((route) => path.startsWith(route))
}
