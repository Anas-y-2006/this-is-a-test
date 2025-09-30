import { useMutation } from '@tanstack/react-query'


import { useAuthNavigation } from '../hooks/useAuthNavigation'
import { authClient } from '../lib/auth-client'
import type { AxiosError } from 'axios'
import type { AuthResponse, RegisterCredentials } from '../types'
import { handleApiError } from '@/lib/errorHandler'

interface UseRegisterOptions {
  onSuccess?: (data: AuthResponse) => void
  onError?: (error: AxiosError) => void
  customErrorHandling?: boolean
}

export const useRegister = (options: UseRegisterOptions = {}) => {
  const { navigateWithRedirect } = useAuthNavigation()

  const mutation = useMutation<
    AuthResponse,
    AxiosError,
    Omit<RegisterCredentials, 'confirmPassword'>
  >({
    mutationFn: async (
      credentials: Omit<RegisterCredentials, 'confirmPassword'>,
    ) => {
      const { data } = await authClient.post('/register', credentials)
      return data?.data
    },
    onSuccess: (data) => {
      navigateWithRedirect('/verify-email')
      options.onSuccess?.(data)
    },
    onError: (error: AxiosError) => {
      if (!options.customErrorHandling) {
        handleApiError(error, 'register')
      } else {
        options.onError?.(error)
      }
    },
  })

  return {
    register: mutation.mutate,
    registerAsync: mutation.mutateAsync,
    isPending: mutation.isPending,
    isError: mutation.isError,
    error: mutation.error,
  }
}
