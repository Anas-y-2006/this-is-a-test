import { useQuery } from '@tanstack/react-query'
import { COURSES_ENDPOINTS } from '../constants'
import { courseKeys } from './useCourses'
import type { CourseResponseDto } from '../types'
import api from '@/lib/api'

interface UseCoursesByCategoryOptions {
  enabled?: boolean
}

export const useCoursesByCategory = (
  categoryId: number,
  options: UseCoursesByCategoryOptions = {},
) => {
  return useQuery({
    queryKey: courseKeys.byCategory(categoryId),
    queryFn: async (): Promise<Array<CourseResponseDto>> => {
      const { data } = await api.get(
        COURSES_ENDPOINTS.COURSES_BY_CATEGORY(categoryId),
      )
      return data
    },
    enabled: options.enabled && !!categoryId,
  })
}
