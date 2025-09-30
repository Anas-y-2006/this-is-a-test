import { useQuery } from '@tanstack/react-query'
import { COURSES_ENDPOINTS } from '../constants'
import { levelKeys } from './useLevels'
import type { LevelResponseDto } from '../types'
import api from '@/lib/api'

interface UseLevelOptions {
  enabled?: boolean
}

export const useLevel = (levelId: number, options: UseLevelOptions = {}) => {
  return useQuery({
    queryKey: levelKeys.detail(levelId),
    queryFn: async (): Promise<LevelResponseDto> => {
      const { data } = await api.get(COURSES_ENDPOINTS.LEVEL_BY_ID(levelId))
      return data
    },
    enabled: options.enabled && !!levelId,
  })
}
