import { useQuery } from '@tanstack/react-query'
import { LEVELS_ENDPOINTS } from '../constants'
import type { LevelResponseDto } from '../types'
import api from '@/lib/api'

export const levelKeys = {
  all: ['levels'] as const,
  lists: () => [...levelKeys.all, 'list'] as const,
  list: (filters?: any) => [...levelKeys.lists(), { filters }] as const,
  details: () => [...levelKeys.all, 'detail'] as const,
  detail: (id: number) => [...levelKeys.details(), id] as const,
  byCourse: (courseId: number) =>
    [...levelKeys.all, 'byCourse', courseId] as const,
}

interface UseLevelsOptions {
  enabled?: boolean
}

export const useLevels = (options: UseLevelsOptions = {}) => {
  const { enabled = true } = options

  return useQuery({
    queryKey: levelKeys.list(),
    queryFn: async (): Promise<Array<LevelResponseDto>> => {
      const { data } = await api.get(LEVELS_ENDPOINTS.LEVELS)
      return data
    },
    enabled,
  })
}
