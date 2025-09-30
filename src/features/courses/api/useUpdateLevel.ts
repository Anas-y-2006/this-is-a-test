import { useMutation, useQueryClient } from '@tanstack/react-query'
import { COURSES_ENDPOINTS } from '../constants'
import { levelKeys } from './useLevels'
import type { LevelDto } from '../types'
import api from '@/lib/api'

interface UpdateLevelParams {
  levelId: number
  levelData: Partial<LevelDto>
}

export const useUpdateLevel = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({
      levelId,
      levelData,
    }: UpdateLevelParams): Promise<void> => {
      await api.put(COURSES_ENDPOINTS.LEVEL_BY_ID(levelId), levelData)
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: levelKeys.all })
      queryClient.invalidateQueries({
        queryKey: levelKeys.detail(variables.levelId),
      })
      if (variables.levelData.courseId) {
        queryClient.invalidateQueries({
          queryKey: levelKeys.byCourse(variables.levelData.courseId),
        })
      }
    },
  })
}
