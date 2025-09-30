import { useQuery } from '@tanstack/react-query'
import { CLASSES_ENDPOINTS } from '../constants'
import type { 
  CourseListResponseDto, 
  CourseFilters,
  OptionDto 
} from '../types'
import api from '@/lib/api'

interface UseClassCoursesOptions extends CourseFilters {
  enabled?: boolean
}

export const courseKeys = {
  all: ['classCourses'] as const,
  lists: () => [...courseKeys.all, 'list'] as const,
  list: (filters: CourseFilters) => [...courseKeys.lists(), { filters }] as const,
}

const transformCoursesToOptions = (courses: CourseListResponseDto): OptionDto[] => {
  if (!courses.data) return []
  
  return courses.data.map(course => ({
    value: course.id || '',
    label: course.name || '',
  })).filter(option => option.value && option.label)
}

export const useClassCourses = (options: UseClassCoursesOptions = {}) => {
  const { enabled = true, ...filters } = options

  return useQuery({
    queryKey: courseKeys.list(filters),
    queryFn: async (): Promise<OptionDto[]> => {
      const params = new URLSearchParams()

      if (filters.courseName) params.append('courseName', filters.courseName)
      if (filters.limit) params.append('limit', filters.limit.toString())

      const queryString = params.toString()
      const endpoint = queryString
        ? `${CLASSES_ENDPOINTS.LIST_COURSES}?${queryString}`
        : CLASSES_ENDPOINTS.LIST_COURSES

      const { data } = await api.get<CourseListResponseDto>(endpoint)
      return transformCoursesToOptions(data)
    },
    enabled,
  })
}