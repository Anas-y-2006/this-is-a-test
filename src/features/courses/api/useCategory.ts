import { useQuery } from '@tanstack/react-query'
import { COURSES_ENDPOINTS } from '../constants'
import { categoryKeys } from './useCategories'
import type { CategoryResponseDto } from '../types'
import api from '@/lib/api'

interface UseCategoryOptions {
  enabled?: boolean
}

export const useCategory = (
  categoryId: number,
  options: UseCategoryOptions = {},
) => {
  return useQuery({
    queryKey: categoryKeys.detail(categoryId),
    queryFn: async (): Promise<CategoryResponseDto> => {
      const { data } = await api.get(
        COURSES_ENDPOINTS.CATEGORY_BY_ID(categoryId),
      )
      return data
    },
    enabled: options.enabled && !!categoryId,
  })
}
