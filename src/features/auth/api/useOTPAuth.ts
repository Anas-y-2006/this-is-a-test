import { useMutation } from '@tanstack/react-query'
import { authClient } from '../lib/auth-client'
import type { AxiosError } from 'axios'

import { handleApiError } from '@/lib/errorHandler'


interface OTPOptions {
  customErrorHandling?: boolean
  onSuccess?: (data?: any) => void
  onError?: (error: AxiosError) => void
}

interface VerifyOTPData {
  email: string
  code: string
}

export const useSendOTP = (options: OTPOptions = {}) => {
  const mutation = useMutation({
    mutationFn: async (email: string) => {
      const { data } = await authClient.post('/send-otp', { email })
      return data
    },
    onSuccess: (data) => {
      options.onSuccess?.(data)
    },
    onError: (error: AxiosError) => {
      if (options.onError) {
        options.onError(error)
      } else if (!options.customErrorHandling) {
        handleApiError(error, 'send-otp')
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

export const useVerifyOTP = (options: OTPOptions = {}) => {
  const mutation = useMutation({
    mutationFn: async (data: VerifyOTPData) => {
      const { data: response } = await authClient.post('/verify-otp', data)
      return response?.data
    },
    onSuccess: (data) => {
      options.onSuccess?.(data)
    },
    onError: (error: AxiosError) => {
      if (options.onError) {
        options.onError(error)
      } else if (!options.customErrorHandling) {
        handleApiError(error, 'verify-otp')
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
