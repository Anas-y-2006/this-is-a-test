import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useRouter } from '@tanstack/react-router'
import type { AxiosError } from 'axios'

import { useAuthStore } from '@/features/auth/stores/auth-store'
import api from '@/lib/api'

interface UseLogoutOptions {
  onSuccess?: () => void
  onError?: (error: AxiosError) => void
}

export const useLogout = (options: UseLogoutOptions = {}) => {
  const queryClient = useQueryClient()
  const router = useRouter()
  const { reset } = useAuthStore()

  const performCleanup = () => {
    reset()

    queryClient.invalidateQueries({ queryKey: ['user'] })
    queryClient.invalidateQueries({ queryKey: ['auth'] })
  }

  const mutation = useMutation({
    mutationFn: async () => {
      await api.post('/auth/logout')
    },
    onSuccess: () => {
      performCleanup()
      router.navigate({ to: '/sign-in' })
      options.onSuccess?.()
    },
    onError: (error: AxiosError) => {
      performCleanup()
      router.navigate({ to: '/sign-in' })
      options.onError?.(error)
    },
  })

  return {
    logout: mutation.mutate,
    logoutAsync: mutation.mutateAsync,
    isPending: mutation.isPending,
    isError: mutation.isError,
    error: mutation.error,
  }
}
