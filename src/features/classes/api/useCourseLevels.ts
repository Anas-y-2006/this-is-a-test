import { useQuery } from '@tanstack/react-query'
import { CLASSES_ENDPOINTS } from '../constants'
import type { 
  CourseLevelsResponseDto, 
  CourseLevelsFilters,
  OptionDto 
} from '../types'
import api from '@/lib/api'

interface UseCourseLevelsOptions extends CourseLevelsFilters {
  enabled?: boolean
}

export const courseLevelsKeys = {
  all: ['courseLevels'] as const,
  lists: () => [...courseLevelsKeys.all, 'list'] as const,
  list: (filters: CourseLevelsFilters) => [...courseLevelsKeys.lists(), { filters }] as const,
}

const transformCourseLevelsToOptions = (courseLevels: CourseLevelsResponseDto): OptionDto[] => {
  if (!courseLevels.levels) return []
  
  return courseLevels.levels.map(level => ({
    value: level.id || '',
    label: level.nameAr || level.name || '',
  })).filter(option => option.value && option.label)
}

export const useCourseLevels = (options: UseCourseLevelsOptions = {}) => {
  const { enabled = true, ...filters } = options

  return useQuery({
    queryKey: courseLevelsKeys.list(filters),
    queryFn: async (): Promise<OptionDto[]> => {
      const params = new URLSearchParams()

      if (filters.courseId) params.append('courseId', filters.courseId.toString())
      if (filters.limit) params.append('limit', filters.limit.toString())

      const queryString = params.toString()
      const endpoint = queryString
        ? `${CLASSES_ENDPOINTS.GET_COURSE_LEVELS}?${queryString}`
        : CLASSES_ENDPOINTS.GET_COURSE_LEVELS

      const { data } = await api.get<CourseLevelsResponseDto>(endpoint)
      return transformCourseLevelsToOptions(data)
    },
    enabled: enabled && !!filters.courseId,
  })
}