import { useMutation } from '@tanstack/react-query'
import { authClient } from '../lib/auth-client'
import type { AxiosError } from 'axios'

import { handleApiError } from '@/lib/errorHandler'


interface EmailVerificationOptions {
  customErrorHandling?: boolean
  onSuccess?: () => void
  onError?: (error: AxiosError) => void
}

export const useSendEmailVerification = (
  options: EmailVerificationOptions = {},
) => {
  const mutation = useMutation({
    mutationFn: async (email: string) => {
      const { data } = await authClient.post('/send-verification', { email })
      return data
    },
    onSuccess: () => {
      options.onSuccess?.()
    },
    onError: (error: AxiosError) => {
      if (options.onError) {
        options.onError(error)
      } else if (!options.customErrorHandling) {
        handleApiError(error, 'send-verification')
      }
    },
  })

  return {
    execute: mutation.mutate,
    isPending: mutation.isPending,
    isError: mutation.isError,
    error: mutation.error,
  }
}

export const useVerifyEmail = (options: EmailVerificationOptions = {}) => {
  const mutation = useMutation({
    mutationFn: async (token: string) => {
      const { data } = await authClient.get(`/verify-email?token=${token}`)
      return data
    },
    onSuccess: () => {
      options.onSuccess?.()
    },
    onError: (error: AxiosError) => {
      if (options.onError) {
        options.onError(error)
      } else if (!options.customErrorHandling) {
        handleApiError(error, 'verify-email')
      }
    },
  })

  return {
    execute: mutation.mutate,
    isPending: mutation.isPending,
    isError: mutation.isError,
    error: mutation.error,
  }
}
