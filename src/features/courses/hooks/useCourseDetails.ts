import { useQuery } from '@tanstack/react-query'
import { courseKeys, fetchCourseDetails } from '../api/courses'

export function useCourseDetails(courseId: string) {
  return useQuery({
    queryKey: courseKeys.detail(courseId),
    queryFn: () => fetchCourseDetails(courseId),
    enabled: !!courseId,
  })
}
