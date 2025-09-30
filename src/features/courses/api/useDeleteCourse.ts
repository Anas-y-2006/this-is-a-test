import { useMutation, useQueryClient } from '@tanstack/react-query'
import { COURSES_ENDPOINTS } from '../constants'
import { courseKeys } from './useCourses'
import api from '@/lib/api'

export const useDeleteCourse = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (courseId: number): Promise<void> => {
      await api.delete(COURSES_ENDPOINTS.COURSE_BY_ID(courseId))
    },
    onSuccess: (_, courseId) => {
      queryClient.invalidateQueries({ queryKey: courseKeys.all })
      queryClient.removeQueries({ queryKey: courseKeys.detail(courseId) })
    },
  })
}
