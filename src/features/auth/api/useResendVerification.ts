import { useMutation } from '@tanstack/react-query'
import { authClient } from '../lib/auth-client'
import type { AxiosError } from 'axios'

import { handleApiError } from '@/lib/errorHandler'


export const useResendVerification = (
  options: {
    customErrorHandling?: boolean
    onSuccess?: () => void
    onError?: (error: AxiosError) => void
  } = {},
) => {
  const mutation = useMutation({
    mutationFn: async (email: string) => {
      const { data } = await authClient.post('/resend-verification', { email })
      return data
    },
    onSuccess: () => {
      options.onSuccess?.()
    },
    onError: (error: AxiosError) => {
      if (!options.customErrorHandling) {
        handleApiError(error, 'resend-verification')
      } else {
        options.onError?.(error)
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
