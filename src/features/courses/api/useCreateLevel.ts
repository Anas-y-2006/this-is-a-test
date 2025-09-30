import { useMutation, useQueryClient } from '@tanstack/react-query'
import { COURSES_ENDPOINTS } from '../constants'
import { levelKeys } from './useLevels'
import type { LevelDto, LevelResponseDto } from '../types'
import api from '@/lib/api'

export const useCreateLevel = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (levelData: LevelDto): Promise<LevelResponseDto> => {
      const { data } = await api.post(COURSES_ENDPOINTS.LEVELS, levelData)
      return data
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: levelKeys.all })
      if (data.courseId) {
        queryClient.invalidateQueries({
          queryKey: levelKeys.byCourse(data.courseId),
        })
      }
    },
  })
}
