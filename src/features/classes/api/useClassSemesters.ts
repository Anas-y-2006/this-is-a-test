import { useQuery } from '@tanstack/react-query'
import { CLASSES_ENDPOINTS } from '../constants'
import type { 
  SemesterListResponseDto, 
  SemesterFilters,
  OptionDto 
} from '../types'
import api from '@/lib/api'

interface UseClassSemestersOptions extends SemesterFilters {
  enabled?: boolean
}

export const semesterKeys = {
  all: ['classSemesters'] as const,
  lists: () => [...semesterKeys.all, 'list'] as const,
  list: (filters: SemesterFilters) => [...semesterKeys.lists(), { filters }] as const,
}

const transformSemestersToOptions = (semesters: SemesterListResponseDto): OptionDto[] => {
  if (!semesters.data) return []
  
  return semesters.data.map(semester => ({
    value: semester.id || '',
    label: semester.nameAr || semester.name || '',
  })).filter(option => option.value && option.label)
}

export const useClassSemesters = (options: UseClassSemestersOptions = {}) => {
  const { enabled = true, ...filters } = options

  return useQuery({
    queryKey: semesterKeys.list(filters),
    queryFn: async (): Promise<OptionDto[]> => {
      const params = new URLSearchParams()

      if (filters.semesterName) params.append('semesterName', filters.semesterName)
      if (filters.language) params.append('language', filters.language)
      if (filters.limit) params.append('limit', filters.limit.toString())

      const queryString = params.toString()
      const endpoint = queryString
        ? `${CLASSES_ENDPOINTS.LIST_SEMESTERS}?${queryString}`
        : CLASSES_ENDPOINTS.LIST_SEMESTERS

      const { data } = await api.get<SemesterListResponseDto>(endpoint)
      return transformSemestersToOptions(data)
    },
    enabled,
  })
}