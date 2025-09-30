import type { Course } from '../types/course'
import api from '@/lib/api'

export const courseKeys = {
  all: ['courses'] as const,
  details: () => [...courseKeys.all, 'detail'] as const,
  detail: (id: string) => [...courseKeys.details(), id] as const,
}

export async function fetchCourseDetails(courseId: string): Promise<Course> {
  const { data } = await api.get<Course>(`/courses/${courseId}`)
  return data
}
