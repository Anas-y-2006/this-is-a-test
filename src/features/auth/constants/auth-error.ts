export const AUTH_ERRORS = {
  INVALID_CREDENTIALS: 'Invalid email or password',
  EMAIL_NOT_VERIFIED: 'Please verify your email before logging in',
  TOKEN_EXPIRED: 'Your session has expired. Please log in again',
  NETWORK_ERROR: 'Network error. Please check your connection',
  RECAPTCHA_FAILED: 'reCAPTCHA verification failed. Please try again',
  UNKNOWN_ERROR: 'An unexpected error occurred. Please try again',
} as const
