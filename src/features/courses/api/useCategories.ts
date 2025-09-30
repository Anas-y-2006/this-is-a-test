import { useQuery } from '@tanstack/react-query'
import { COURSES_ENDPOINTS } from '../constants'
import type { CategoryResponseDto } from '../types'
import api from '@/lib/api'

export const categoryKeys = {
  all: ['categories'] as const,
  lists: () => [...categoryKeys.all, 'list'] as const,
  list: (filters: string) => [...categoryKeys.lists(), { filters }] as const,
  details: () => [...categoryKeys.all, 'detail'] as const,
  detail: (id: number) => [...categoryKeys.details(), id] as const,
}

interface UseCategoriesOptions {
  enabled?: boolean
}

export const useCategories = (options: UseCategoriesOptions = {}) => {
  return useQuery({
    queryKey: categoryKeys.lists(),
    queryFn: async (): Promise<Array<CategoryResponseDto>> => {
      const { data } = await api.get(COURSES_ENDPOINTS.CATEGORIES)
      return data
    },
    enabled: options.enabled,
  })
}
