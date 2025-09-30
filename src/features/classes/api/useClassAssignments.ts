import { useQuery } from '@tanstack/react-query'
import { CLASSES_ENDPOINTS } from '../constants/classes-endpoints'
import type {
  AssignmentDisplayData,
  AssignmentFilters,
  UseClassAssignmentsOptions
} from '../types/assignments'
import api from '@/lib/api'

export const classAssignmentsKeys = {
  all: ['classAssignments'] as const,
  lists: () => [...classAssignmentsKeys.all, 'list'] as const,
  list: (classId: string, filters: AssignmentFilters) =>
    [...classAssignmentsKeys.lists(), { classId, filters }] as const,
}

export const useClassAssignments = (classId: string, options: UseClassAssignmentsOptions = {}) => {
  const { enabled = true, ...filters } = options

  return useQuery({
    queryKey: classAssignmentsKeys.list(classId, filters),
    queryFn: async (): Promise<{ data: AssignmentDisplayData[], pagination: any }> => {
      const params = new URLSearchParams()

      if (filters.Title) params.append('Title', filters.Title)
      if (filters.Status) params.append('Status', filters.Status)
      if (filters.Page) params.append('Page', filters.Page.toString())
      if (filters.Limit) params.append('Limit', filters.Limit.toString())

      const queryString = params.toString()
      const endpoint = queryString
        ? `${CLASSES_ENDPOINTS.GET_CLASS_ASSIGNMENTS(classId)}?${queryString}`
        : CLASSES_ENDPOINTS.GET_CLASS_ASSIGNMENTS(classId)

      // TODO: Replace with actual API call when endpoint is available
      // const { data } = await api.get<any>(endpoint)

      // Placeholder data until API is available
      return {
        data: [],
        pagination: { total: 0, page: 1, limit: 10 }
      }
    },
    enabled: enabled && !!classId && false, // Disable until API is available
  })
}