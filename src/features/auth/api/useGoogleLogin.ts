import { useMutation } from '@tanstack/react-query'
import { authClient } from '../lib/auth-client'
import type { AxiosError } from 'axios'

import { handleApiError } from '@/lib/errorHandler'


interface UseGoogleLoginOptions {
  onSuccess?: (data: { url: string }) => void
  customErrorHandling?: boolean
}

export const useGoogleLogin = (options: UseGoogleLoginOptions = {}) => {
  const mutation = useMutation({
    mutationFn: async (redirectUrl?: string) => {
      const params = new URLSearchParams()
      if (redirectUrl) {
        params.append('redirectUrl', redirectUrl)
      }

      const { data } = await authClient.get(
        `/google/login${params.toString() ? '?' + params.toString() : ''}`,
      )
      return data
    },
    onSuccess: (data) => {
      if (data?.url) {
        window.location.href = data.url
      }
      options.onSuccess?.(data)
    },
    onError: (error: AxiosError) => {
      if (!options.customErrorHandling) {
        handleApiError(error, 'google-login')
      }
    },
  })

  return {
    loginWithGoogle: mutation.mutate,
    loginWithGoogleAsync: mutation.mutateAsync,
    isPending: mutation.isPending,
    isError: mutation.isError,
    error: mutation.error,
  }
}
