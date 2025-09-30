import { useMutation, useQueryClient } from '@tanstack/react-query'
import { CLASSES_ENDPOINTS } from '../constants'
import { classKeys } from './useClasses'
import api from '@/lib/api'

export const useDeleteClass = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (id: string): Promise<void> => {
      await api.delete(CLASSES_ENDPOINTS.DELETE_CLASS(id))
    },
    onSuccess: () => {
      // Invalidate classes list to refetch
      queryClient.invalidateQueries({ queryKey: classKeys.lists() })
    },
  })
}
