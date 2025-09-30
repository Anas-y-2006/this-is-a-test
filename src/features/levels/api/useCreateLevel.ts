import { useMutation, useQueryClient } from '@tanstack/react-query'
import { LEVELS_ENDPOINTS } from '../constants'
import { levelKeys } from './useLevels'
import type { LevelDto, LevelResponseDto } from '../types'
import api from '@/lib/api'

export const useCreateLevel = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (data: LevelDto): Promise<LevelResponseDto> => {
      const { data: response } = await api.post(LEVELS_ENDPOINTS.LEVELS, data)
      return response
    },
    onSuccess: () => {
      // Invalidate levels list to refetch
      queryClient.invalidateQueries({ queryKey: levelKeys.lists() })
    },
  })
}
