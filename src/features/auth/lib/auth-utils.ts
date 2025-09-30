export const jwtUtils = {
  decode: (token: string) => {
    try {
      const payload = token.split('.')[1]
      const decoded = JSON.parse(atob(payload))
      return decoded
    } catch {
      return null
    }
  },

  isExpired: (token: string) => {
    const decoded = jwtUtils.decode(token)
    if (!decoded || !decoded.exp) return true

    const now = Math.floor(Date.now() / 1000)
    return decoded.exp < now
  },

  getExpirationTime: (token: string) => {
    const decoded = jwtUtils.decode(token)
    return decoded?.exp ? decoded.exp * 1000 : null
  },
}

// Form utilities
export const formUtils = {
  formatApiError: (error: any): string => {
    if (typeof error === 'string') return error
    if (error?.message) return error.message
    if (error?.error) return error.error
    return 'An unexpected error occurred'
  },

  sanitizeInput: (input: string): string => {
    return input.trim().toLowerCase()
  },

  generateRedirectUrl: (
    currentPath: string,
    fallback: string = '/dashboard',
  ): string => {
    const urlParams = new URLSearchParams(window.location.search)
    const redirectUrl = urlParams.get('redirect')

    if (redirectUrl && redirectUrl !== currentPath) {
      return redirectUrl
    }

    return fallback
  },

  formatPhoneNumber: (phoneNumber: string, countryCode: string): string => {
    // Remove any non-digit characters except +
    const cleaned = phoneNumber.replace(/[^\d+]/g, '')
    return `${countryCode}${cleaned.replace(/^\+/, '')}`
  },

  // Date utilities
  calculateAge: (birthDate: string): number => {
    const today = new Date()
    const birth = new Date(birthDate)
    let age = today.getFullYear() - birth.getFullYear()
    const monthDiff = today.getMonth() - birth.getMonth()

    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < birth.getDate())
    ) {
      age--
    }

    return age
  },

  isValidAge: (
    birthDate: string,
    minAge: number = 13,
    maxAge: number = 120,
  ): boolean => {
    const age = formUtils.calculateAge(birthDate)
    return age >= minAge && age <= maxAge
  },
}
