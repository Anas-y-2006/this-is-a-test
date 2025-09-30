import { useMutation, useQueryClient } from '@tanstack/react-query'
import { COURSES_ENDPOINTS } from '../constants'
import { courseKeys } from './useCourses'
import type { CourseDto, CourseResponseDto } from '../types'
import api from '@/lib/api'

export const useCreateCourse = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (courseData: CourseDto): Promise<CourseResponseDto> => {
      const { data } = await api.post(COURSES_ENDPOINTS.COURSES, courseData)
      return data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: courseKeys.all })
    },
  })
}
