import { useMutation, useQueryClient } from '@tanstack/react-query'
import { COURSES_ENDPOINTS } from '../constants'
import { categoryKeys } from './useCategories'
import type { CategoryDto, CategoryResponseDto } from '../types'
import api from '@/lib/api'

export const useCreateCategory = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (
      categoryData: CategoryDto,
    ): Promise<CategoryResponseDto> => {
      const { data } = await api.post(
        COURSES_ENDPOINTS.CATEGORIES,
        categoryData,
      )
      return data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: categoryKeys.all })
    },
  })
}
