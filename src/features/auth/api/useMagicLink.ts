import { useMutation } from '@tanstack/react-query'
import { authClient } from '../lib/auth-client'
import type { AxiosError } from 'axios'

import { handleApiError } from '@/lib/errorHandler'


interface MagicLinkOptions {
  customErrorHandling?: boolean
  onSuccess?: (data?: any) => void
  onError?: (error: AxiosError) => void
}

export const useSendMagicLink = (options: MagicLinkOptions = {}) => {
  const mutation = useMutation({
    mutationFn: async (email: string) => {
      const { data } = await authClient.post('/send-magic-link', { email })
      return data
    },
    onSuccess: (data) => {
      options.onSuccess?.(data)
    },
    onError: (error: AxiosError) => {
      if (options.onError) {
        options.onError(error)
      } else if (!options.customErrorHandling) {
        handleApiError(error, 'send-magic-link')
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

export const useVerifyMagicLink = (options: MagicLinkOptions = {}) => {
  const mutation = useMutation({
    mutationFn: async (token: string) => {
      const { data } = await authClient.post('/verify-magic-link', { token })
      return data?.data
    },
    onSuccess: (data) => {
      console.log({ ...data })

      options.onSuccess?.(data)
    },
    onError: (error: AxiosError) => {
      if (options.onError) {
        options.onError(error)
      } else if (!options.customErrorHandling) {
        handleApiError(error, 'verify-magic-link')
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
