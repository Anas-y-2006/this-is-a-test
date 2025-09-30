import { useMutation, useQueryClient } from '@tanstack/react-query'
import { COURSES_ENDPOINTS } from '../constants'
import { categoryKeys } from './useCategories'
import type { CategoryDto } from '../types'
import api from '@/lib/api'

interface UpdateCategoryParams {
  categoryId: number
  categoryData: Partial<CategoryDto>
}

export const useUpdateCategory = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({
      categoryId,
      categoryData,
    }: UpdateCategoryParams): Promise<void> => {
      await api.put(COURSES_ENDPOINTS.CATEGORY_BY_ID(categoryId), categoryData)
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: categoryKeys.all })
      queryClient.invalidateQueries({
        queryKey: categoryKeys.detail(variables.categoryId),
      })
    },
  })
}
