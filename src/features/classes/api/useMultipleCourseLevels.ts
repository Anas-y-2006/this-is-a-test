import { useQueries } from '@tanstack/react-query'
import { CLASSES_ENDPOINTS } from '../constants'
import type { 
  CourseLevelsResponseDto, 
  OptionDto 
} from '../types'
import api from '@/lib/api'
import { courseLevelsKeys } from './useCourseLevels'

interface UseMultipleCourseLevelsOptions {
  enabled?: boolean
  limit?: number
}

const transformCourseLevelsToOptions = (courseLevels: CourseLevelsResponseDto): OptionDto[] => {
  if (!courseLevels.levels) return []
  
  return courseLevels.levels.map(level => ({
    value: level.id || '',
    label: level.nameAr || level.name || '',
  })).filter(option => option.value && option.label)
}

const fetchCourseLevels = async (courseId: number, limit?: number): Promise<OptionDto[]> => {
  const params = new URLSearchParams()
  params.append('courseId', courseId.toString())
  if (limit) params.append('limit', limit.toString())

  const queryString = params.toString()
  const endpoint = `${CLASSES_ENDPOINTS.GET_COURSE_LEVELS}?${queryString}`

  const { data } = await api.get<CourseLevelsResponseDto>(endpoint)
  return transformCourseLevelsToOptions(data)
}

export const useMultipleCourseLevels = (
  courseIds: number[], 
  options: UseMultipleCourseLevelsOptions = {}
) => {
  const { enabled = true, limit } = options

  const queries = useQueries({
    queries: courseIds.map(courseId => ({
      queryKey: courseLevelsKeys.list({ courseId, limit }),
      queryFn: () => fetchCourseLevels(courseId, limit),
      enabled: enabled && !!courseId,
    })),
  })

  // Combine results from all queries
  const isLoading = queries.some(query => query.isLoading)
  const isError = queries.some(query => query.isError)
  const errors = queries.filter(query => query.error).map(query => query.error)

  // Combine and deduplicate levels from all courses
  const allLevels = queries
    .filter(query => query.data)
    .flatMap(query => query.data!)

  // Deduplicate by level ID
  const uniqueLevels = allLevels.reduce((acc: OptionDto[], current) => {
    const exists = acc.find(item => item.value === current.value)
    if (!exists) {
      acc.push(current)
    }
    return acc
  }, [])

  // Sort levels alphabetically by label
  const sortedLevels = uniqueLevels.sort((a, b) => a.label.localeCompare(b.label))

  return {
    data: sortedLevels,
    isLoading,
    isError,
    errors,
    // Individual query results for debugging
    queries,
  }
}