import { useQuery } from '@tanstack/react-query'
import { CLASSES_ENDPOINTS } from '../constants'
import type { ClassFilters, ClassListResponseDto } from '../types'
import api from '@/lib/api'

export const classKeys = {
  all: ['classes'] as const,
  lists: () => [...classKeys.all, 'list'] as const,
  list: (filters: ClassFilters) => [...classKeys.lists(), { filters }] as const,
  details: () => [...classKeys.all, 'detail'] as const,
  detail: (id: string) => [...classKeys.details(), id] as const,
  whatsappLink: (id: string) => [...classKeys.all, 'whatsapp', id] as const,
  // Related data query keys
  semesters: () => [...classKeys.all, 'semesters'] as const,
  courses: () => [...classKeys.all, 'courses'] as const,
  teachers: () => [...classKeys.all, 'teachers'] as const,
}

interface UseClassesOptions extends ClassFilters {
  enabled?: boolean
}

export const useClasses = (options: UseClassesOptions = {}) => {
  const { enabled = true, ...filters } = options

  return useQuery({
    queryKey: classKeys.list(filters),
    queryFn: async (): Promise<ClassListResponseDto> => {
      const params = new URLSearchParams()

      if (filters.className) params.append('ClassName', filters.className)
      if (filters.teacherId)
        params.append('TeacherId', filters.teacherId.toString())
      if (filters.courseId)
        params.append('CourseId', filters.courseId.toString())
      if (filters.semesterId)
        params.append('SemesterId', filters.semesterId.toString())
      if (filters.status) params.append('Status', filters.status)
      if (filters.languageId)
        params.append('LanguageId', filters.languageId.toString())
      if (filters.page) params.append('Page', filters.page.toString())
      if (filters.limit) params.append('Limit', filters.limit.toString())

      const queryString = params.toString()

      const endpoint = queryString
        ? `${CLASSES_ENDPOINTS.GET_ALL_CLASSES}?${queryString}`
        : CLASSES_ENDPOINTS.GET_ALL_CLASSES

      const { data } = await api.get(endpoint)
      return data
    },
    enabled,
  })
}
