import { useQuery } from '@tanstack/react-query'
import { CLASSES_ENDPOINTS } from '../constants/classes-endpoints'
import type {
  LectureListResponse,
  LectureFilters,
  LectureDisplayData,
  UseClassLecturesOptions,
} from '../types/lectures'
import api from '@/lib/api'

export const classLecturesKeys = {
  all: ['classLectures'] as const,
  lists: () => [...classLecturesKeys.all, 'list'] as const,
  list: (classId: string, filters: LectureFilters) =>
    [...classLecturesKeys.lists(), { classId, filters }] as const,
}

const transformLecturesForDisplay = (
  lecturesResponse: LectureListResponse,
): LectureDisplayData[] => {
  if (!lecturesResponse.data) return []

  return lecturesResponse.data
    .map((lecture) => ({
      id: lecture.lectureOrder.toString(),
      name: lecture.name || `Lecture ${lecture.lectureOrder}`,
      week: `Week ${lecture.weekNumber}`,
      content: lecture.contentSummary?.join(', ') || 'No content summary',
      attendance: `${lecture.attendanceCount.present}/${lecture.attendanceCount.total}`,
      status: lecture.completionStatus.allDataEntered
        ? 'completed'
        : lecture.completionStatus.missingAttendance || lecture.completionStatus.missingMarks
          ? 'missing_info'
          : 'scheduled',
      completionDate: lecture.completionStatus.allDataEntered
        ? new Date().toISOString() // Use current date as placeholder since API doesn't provide completion date
        : undefined,
    }))
    .filter((lecture) => lecture.name)
}

export const useClassLectures = (
  classId: string,
  options: UseClassLecturesOptions = {},
) => {
  const { enabled = true, ...filters } = options

  return useQuery({
    queryKey: classLecturesKeys.list(classId, filters),
    queryFn: async (): Promise<{
      data: LectureDisplayData[]
      pagination: any
    }> => {
      const params = new URLSearchParams()

      if (filters.Week) params.append('Week', filters.Week.toString())
      if (filters.Status) params.append('Status', filters.Status)
      if (filters.Page) params.append('Page', filters.Page.toString())
      if (filters.Limit) params.append('Limit', filters.Limit.toString())

      const queryString = params.toString()
      const endpoint = queryString
        ? `${CLASSES_ENDPOINTS.GET_CLASS_LECTURES(classId)}?${queryString}`
        : CLASSES_ENDPOINTS.GET_CLASS_LECTURES(classId)

      const { data } = await api.get<LectureListResponse>(endpoint)
      return {
        data: transformLecturesForDisplay(data),
        pagination: data.pagination,
      }
    },
    enabled: enabled && !!classId,
  })
}
