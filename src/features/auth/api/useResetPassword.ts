import { useMutation } from '@tanstack/react-query'
import { authClient } from '../lib/auth-client'
import type { AxiosError } from 'axios'

import { handleApiError } from '@/lib/errorHandler'


export const useResetPassword = (
  options: { customErrorHandling?: boolean; onSuccess?: () => void } = {},
) => {
  const mutation = useMutation({
    mutationFn: async ({
      token,
      password,
    }: {
      token: string
      password: string
    }) => {
      const { data } = await authClient.post('/reset-password', {
        token,
        password,
      })
      return data
    },
    onSuccess: () => {
      options.onSuccess?.()
      window.location.href = '/sign-in'
    },
    onError: (error: AxiosError) => {
      if (!options.customErrorHandling) {
        handleApiError(error, 'reset-password')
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
