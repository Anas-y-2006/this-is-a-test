import { useQuery } from '@tanstack/react-query'
import { CLASSES_ENDPOINTS } from '../constants/classes-endpoints'
import type {
  ExamDisplayData,
  ExamFilters,
  UseClassExamsOptions
} from '../types/exams'
import api from '@/lib/api'

export const classExamsKeys = {
  all: ['classExams'] as const,
  lists: () => [...classExamsKeys.all, 'list'] as const,
  list: (classId: string, filters: ExamFilters) =>
    [...classExamsKeys.lists(), { classId, filters }] as const,
}

export const useClassExams = (classId: string, options: UseClassExamsOptions = {}) => {
  const { enabled = true, ...filters } = options

  return useQuery({
    queryKey: classExamsKeys.list(classId, filters),
    queryFn: async (): Promise<{ data: ExamDisplayData[], pagination: any }> => {
      const params = new URLSearchParams()

      if (filters.ExamName) params.append('ExamName', filters.ExamName)
      if (filters.Status) params.append('Status', filters.Status)
      if (filters.Page) params.append('Page', filters.Page.toString())
      if (filters.Limit) params.append('Limit', filters.Limit.toString())

      const queryString = params.toString()
      const endpoint = queryString
        ? `${CLASSES_ENDPOINTS.GET_CLASS_EXAMS(classId)}?${queryString}`
        : CLASSES_ENDPOINTS.GET_CLASS_EXAMS(classId)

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