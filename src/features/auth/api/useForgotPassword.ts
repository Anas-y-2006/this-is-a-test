import { useMutation } from '@tanstack/react-query'
import { authClient } from '../lib/auth-client'
import type { AxiosError } from 'axios'

import { handleApiError } from '@/lib/errorHandler'


interface ForgotPasswordOptions {
  customErrorHandling?: boolean
  onSuccess?: () => void
  onError?: (error: AxiosError) => void
}

interface ResetPasswordData {
  email: string
  code: string
  password: string
}

interface VerifyCodeData {
  email: string
  code: string
}

export const useForgotPassword = (options: ForgotPasswordOptions = {}) => {
  const sendCodeMutation = useMutation({
    mutationFn: async (email: string) => {
      const { data } = await authClient.post('/forgot-password', { email })
      return data
    },
    onSuccess: () => {
      options.onSuccess?.()
    },
    onError: (error: AxiosError) => {
      if (options.onError) {
        options.onError(error)
      } else if (!options.customErrorHandling) {
        handleApiError(error, 'forgot-password')
      }
    },
  })

  return {
    execute: sendCodeMutation.mutate,
    isPending: sendCodeMutation.isPending,
    isError: sendCodeMutation.isError,
    error: sendCodeMutation.error,
  }
}

export const useVerifyResetCode = (options: ForgotPasswordOptions = {}) => {
  const mutation = useMutation({
    mutationFn: async (data: VerifyCodeData) => {
      const { data: response } = await authClient.post(
        '/verify-reset-code',
        data,
      )
      return response
    },
    onSuccess: () => {
      options.onSuccess?.()
    },
    onError: (error: AxiosError) => {
      if (options.onError) {
        options.onError(error)
      } else if (!options.customErrorHandling) {
        handleApiError(error, 'verify-reset-code')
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

export const useResetPasswordWithCode = (
  options: ForgotPasswordOptions = {},
) => {
  const mutation = useMutation({
    mutationFn: async (data: ResetPasswordData) => {
      const { data: response } = await authClient.post('/reset-password', data)
      return response
    },
    onSuccess: () => {
      options.onSuccess?.()
    },
    onError: (error: AxiosError) => {
      if (options.onError) {
        options.onError(error)
      } else if (!options.customErrorHandling) {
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
