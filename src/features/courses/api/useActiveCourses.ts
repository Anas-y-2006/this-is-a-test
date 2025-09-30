import { useQuery } from '@tanstack/react-query'
import { COURSES_ENDPOINTS } from '../constants'
import { courseKeys } from './useCourses'
import type { CourseResponseDto } from '../types'
import api from '@/lib/api'

interface UseActiveCoursesOptions {
  enabled?: boolean
}

export const useActiveCourses = (options: UseActiveCoursesOptions = {}) => {
  return useQuery({
    queryKey: courseKeys.active(),
    queryFn: async (): Promise<Array<CourseResponseDto>> => {
      const { data } = await api.get(COURSES_ENDPOINTS.ACTIVE_COURSES)
      return data
    },
    enabled: options.enabled,
  })
}
