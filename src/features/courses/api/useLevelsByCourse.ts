import { useQuery } from '@tanstack/react-query'
import { COURSES_ENDPOINTS } from '../constants'
import { levelKeys } from './useLevels'
import type { LevelResponseDto } from '../types'
import api from '@/lib/api'

interface UseLevelsByCourseOptions {
  enabled?: boolean
}

export const useLevelsByCourse = (
  courseId: number,
  options: UseLevelsByCourseOptions = {},
) => {
  return useQuery({
    queryKey: levelKeys.byCourse(courseId),
    queryFn: async (): Promise<Array<LevelResponseDto>> => {
      const { data } = await api.get(
        COURSES_ENDPOINTS.LEVELS_BY_COURSE(courseId),
      )
      return data
    },
    enabled: options.enabled && !!courseId,
  })
}
