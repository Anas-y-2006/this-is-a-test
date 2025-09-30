import { useQuery } from '@tanstack/react-query'
import { COURSES_ENDPOINTS } from '../constants'
import type { LevelResponseDto } from '../types'
import api from '@/lib/api'

export const levelKeys = {
  all: ['levels'] as const,
  lists: () => [...levelKeys.all, 'list'] as const,
  list: (filters: string) => [...levelKeys.lists(), { filters }] as const,
  details: () => [...levelKeys.all, 'detail'] as const,
  detail: (id: number) => [...levelKeys.details(), id] as const,
  byCourse: (courseId: number) =>
    [...levelKeys.all, 'course', courseId] as const,
}

interface UseLevelsOptions {
  enabled?: boolean
}

export const useLevels = (options: UseLevelsOptions = {}) => {
  return useQuery({
    queryKey: levelKeys.lists(),
    queryFn: async (): Promise<Array<LevelResponseDto>> => {
      const { data } = await api.get(COURSES_ENDPOINTS.LEVELS)
      return data
    },
    enabled: options.enabled,
  })
}
