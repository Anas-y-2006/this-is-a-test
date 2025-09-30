import { useQuery } from '@tanstack/react-query'
import { COURSES_ENDPOINTS } from '../constants'
import type { CourseResponseDto } from '../types'
import api from '@/lib/api'

export const courseKeys = {
  all: ['courses'] as const,
  lists: () => [...courseKeys.all, 'list'] as const,
  list: (filters: string) => [...courseKeys.lists(), { filters }] as const,
  details: () => [...courseKeys.all, 'detail'] as const,
  detail: (id: number) => [...courseKeys.details(), id] as const,
  active: () => [...courseKeys.all, 'active'] as const,
  byCategory: (categoryId: number) =>
    [...courseKeys.all, 'category', categoryId] as const,
}

interface UseCoursesOptions {
  enabled?: boolean
}

export const useCourses = (options: UseCoursesOptions = {}) => {
  return useQuery({
    queryKey: courseKeys.lists(),
    queryFn: async (): Promise<Array<CourseResponseDto>> => {
      const { data } = await api.get(COURSES_ENDPOINTS.COURSES)
      return data
    },
    enabled: options.enabled,
  })
}
