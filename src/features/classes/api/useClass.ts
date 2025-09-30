import { useQuery } from '@tanstack/react-query'
import { CLASSES_ENDPOINTS } from '../constants'
import { classKeys } from './useClasses'
import type { ClassDetailResponseDto } from '../types'
import api from '@/lib/api'

interface UseClassOptions {
  enabled?: boolean
  languageId?: number
}

export const useClass = (id: string, options: UseClassOptions = {}) => {
  const { enabled = true, languageId } = options

  return useQuery({
    queryKey: classKeys.detail(id),
    queryFn: async (): Promise<ClassDetailResponseDto> => {
      const params = new URLSearchParams()
      if (languageId) params.append('languageId', languageId.toString())

      const queryString = params.toString()
      const endpoint = queryString
        ? `${CLASSES_ENDPOINTS.GET_CLASS_BY_ID(id)}?${queryString}`
        : CLASSES_ENDPOINTS.GET_CLASS_BY_ID(id)

      const { data } = await api.get(endpoint)
      return data
    },
    enabled: enabled && !!id,
  })
}
