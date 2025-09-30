import { useMutation, useQueryClient } from '@tanstack/react-query'
import { COURSES_ENDPOINTS } from '../constants'
import { categoryKeys } from './useCategories'
import api from '@/lib/api'

export const useDeleteCategory = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (categoryId: number): Promise<void> => {
      await api.delete(COURSES_ENDPOINTS.CATEGORY_BY_ID(categoryId))
    },
    onSuccess: (_, categoryId) => {
      queryClient.invalidateQueries({ queryKey: categoryKeys.all })
      queryClient.removeQueries({ queryKey: categoryKeys.detail(categoryId) })
    },
  })
}
