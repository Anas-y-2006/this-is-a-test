import { useMutation } from '@tanstack/react-query'
import { useRouter } from '@tanstack/react-router'


import { useAuthNavigation } from '../hooks/useAuthNavigation'
import { authClient } from '../lib/auth-client'
import type { AxiosError } from 'axios'
import type { LoginCredentials } from '../types'
import { handleApiError } from '@/lib/errorHandler'
import { useAuthStore } from '@/features/auth/stores/auth-store'

interface UseLoginOptions {
  onSuccess?: (data: any) => void
  onError?: (error: AxiosError) => void
  customErrorHandling?: boolean
}

export const useLogin = (options: UseLoginOptions = {}) => {
  const { navigateWithRedirect } = useAuthNavigation()
  const router = useRouter()

  const mutation = useMutation({
    mutationFn: async (credentials: LoginCredentials) => {
      const { data } = await authClient.post('/login', credentials)
      return data?.data
    },
    onSuccess: (data) => {
      const store = useAuthStore.getState()

      store.setAccessToken(data.accessToken)
      store.setUser(data.user)

      navigateWithRedirect('/')
      options.onSuccess?.(data)
    },
    onError: (error: AxiosError) => {
      // Check if the error is due to unverified email
      if ((error.response?.data as any)?.code === 'AUTH_EMAIL_NOT_VERIFIED') {
        // Navigate to email confirmation page with the email
        const email = error.config?.data
          ? JSON.parse(error.config.data).email
          : ''
        router.navigate({
          to: '/confirm-email',
          search: { email },
        })
        return
      }

      if (!options.customErrorHandling) {
        handleApiError(error, 'login')
      } else {
        options.onError?.(error)
      }
    },
  })

  return {
    login: mutation.mutate,
    loginAsync: mutation.mutateAsync,
    isPending: mutation.isPending,
    isError: mutation.isError,
    error: mutation.error,
  }
}
