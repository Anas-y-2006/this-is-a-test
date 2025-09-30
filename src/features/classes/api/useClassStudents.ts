import { useQuery } from '@tanstack/react-query'
import { CLASSES_ENDPOINTS } from '../constants/classes-endpoints'
import type {
  ClassStudentsListResponseDto,
  ClassStudentsFilters,
  OptionDto,
} from '../types'
import api from '@/lib/api'

interface UseClassStudentsOptions extends ClassStudentsFilters {
  enabled?: boolean
}

export const classStudentsKeys = {
  all: ['classStudents'] as const,
  lists: () => [...classStudentsKeys.all, 'list'] as const,
  list: (classId: string, filters: ClassStudentsFilters) =>
    [...classStudentsKeys.lists(), { classId, filters }] as const,
}

export const useClassStudents = (
  classId: string,
  options: UseClassStudentsOptions = {},
) => {
  const { enabled = true, ...filters } = options

  return useQuery({
    queryKey: classStudentsKeys.list(classId, filters),
    queryFn: async (): Promise<ClassStudentsListResponseDto> => {
      const params = new URLSearchParams()

      if (filters.StudentName) params.append('StudentName', filters.StudentName)
      if (filters.SortBy) params.append('SortBy', filters.SortBy)
      if (filters.SortOrder) params.append('SortOrder', filters.SortOrder)
      if (filters.Page) params.append('Page', filters.Page.toString())
      if (filters.Limit) params.append('Limit', filters.Limit.toString())

      const queryString = params.toString()
      const endpoint = queryString
        ? `${CLASSES_ENDPOINTS.GET_CLASS_STUDENTS(classId)}?${queryString}`
        : CLASSES_ENDPOINTS.GET_CLASS_STUDENTS(classId)

      const { data } = await api.get<ClassStudentsListResponseDto>(endpoint)
      return data
    },
    enabled: enabled && !!classId,
  })
}
