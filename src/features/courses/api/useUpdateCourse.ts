import { useMutation, useQueryClient } from '@tanstack/react-query'
import { COURSES_ENDPOINTS } from '../constants'
import { courseKeys } from './useCourses'
import type { CourseDto } from '../types'
import api from '@/lib/api'

interface UpdateCourseParams {
  courseId: number
  courseData: Partial<CourseDto>
}

export const useUpdateCourse = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({
      courseId,
      courseData,
    }: UpdateCourseParams): Promise<void> => {
      await api.put(COURSES_ENDPOINTS.COURSE_BY_ID(courseId), courseData)
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: courseKeys.all })
      queryClient.invalidateQueries({
        queryKey: courseKeys.detail(variables.courseId),
      })
    },
  })
}
