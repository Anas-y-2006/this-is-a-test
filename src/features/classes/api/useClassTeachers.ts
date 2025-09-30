import { useQuery } from '@tanstack/react-query'
import { CLASSES_ENDPOINTS } from '../constants'
import type { 
  TeacherListResponseDto, 
  TeacherFilters,
  OptionDto 
} from '../types'
import api from '@/lib/api'

interface UseClassTeachersOptions extends TeacherFilters {
  enabled?: boolean
}

export const teacherKeys = {
  all: ['classTeachers'] as const,
  lists: () => [...teacherKeys.all, 'list'] as const,
  list: (filters: TeacherFilters) => [...teacherKeys.lists(), { filters }] as const,
}

const transformTeachersToOptions = (teachers: TeacherListResponseDto): OptionDto[] => {
  if (!teachers.data) return []
  
  return teachers.data.map(teacher => ({
    value: teacher.id || '',
    label: teacher.name || '',
  })).filter(option => option.value && option.label)
}

export const useClassTeachers = (options: UseClassTeachersOptions = {}) => {
  const { enabled = true, ...filters } = options

  return useQuery({
    queryKey: teacherKeys.list(filters),
    queryFn: async (): Promise<OptionDto[]> => {
      const params = new URLSearchParams()

      if (filters.teacherName) params.append('teacherName', filters.teacherName)
      if (filters.language) params.append('language', filters.language)
      if (filters.limit) params.append('limit', filters.limit.toString())

      const queryString = params.toString()
      const endpoint = queryString
        ? `${CLASSES_ENDPOINTS.LIST_TEACHERS}?${queryString}`
        : CLASSES_ENDPOINTS.LIST_TEACHERS

      const { data } = await api.get<TeacherListResponseDto>(endpoint)
      return transformTeachersToOptions(data)
    },
    enabled,
  })
}