export interface AttendanceCountDto {
  present: number
  total: number
}

export interface CompletionStatusDto {
  allDataEntered: boolean
  missingAttendance: boolean
  missingMarks: boolean
}

export interface LectureListItemDto {
  lectureOrder: number
  name: string | null
  weekNumber: number
  contentSummary: string[] | null
  attendanceCount: AttendanceCountDto
  status: string | null
  completionStatus: CompletionStatusDto
}

export interface PaginationMetadata {
  currentPage: number
  totalPages: number
  pageSize: number
  totalCount: number
  hasPrevious: boolean
  hasNext: boolean
}

export interface LectureListResponse {
  data: LectureListItemDto[] | null
  pagination: PaginationMetadata
}

export interface LectureDisplayData {
  id: string
  name: string
  week: string
  content: string
  attendance: string
  status: 'completed' | 'scheduled' | 'missing_info'
  completionDate?: string
}

export interface LectureFilters {
  Week?: number
  Status?: string
  Page?: number
  Limit?: number
}

export interface UseClassLecturesOptions extends LectureFilters {
  enabled?: boolean
}
