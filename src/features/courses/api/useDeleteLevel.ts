import { useMutation, useQueryClient } from '@tanstack/react-query'
import { COURSES_ENDPOINTS } from '../constants'
import { levelKeys } from './useLevels'
import api from '@/lib/api'

export const useDeleteLevel = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (levelId: number): Promise<void> => {
      await api.delete(COURSES_ENDPOINTS.LEVEL_BY_ID(levelId))
    },
    onSuccess: (_, levelId) => {
      queryClient.invalidateQueries({ queryKey: levelKeys.all })
      queryClient.removeQueries({ queryKey: levelKeys.detail(levelId) })
    },
  })
}
