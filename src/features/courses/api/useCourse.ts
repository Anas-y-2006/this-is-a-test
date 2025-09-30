import { useQuery } from '@tanstack/react-query'
import { COURSES_ENDPOINTS } from '../constants'
import { courseKeys } from './useCourses'
import type { CourseResponseDto } from '../types'
import api from '@/lib/api'

interface UseCourseOptions {
  enabled?: boolean
}

export const useCourse = (courseId: number, options: UseCourseOptions = {}) => {
  return useQuery({
    queryKey: courseKeys.detail(courseId),
    queryFn: async (): Promise<CourseResponseDto> => {
      const { data } = await api.get(COURSES_ENDPOINTS.COURSE_BY_ID(courseId))
      return data
    },
    enabled: options.enabled && !!courseId,
  })
}
