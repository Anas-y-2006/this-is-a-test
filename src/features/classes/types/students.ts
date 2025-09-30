export type StudentStatus = 'good' | 'warning' | 'bad' | 'withdrawn' | 'kicked'

export interface StudentDisplayData {
  id: string
  studentName: string
  course: string
  overallMark: number | null
  absenceCount: number
  alertCount: number
  status: StudentStatus
  enrollmentId?: string
}

export interface StudentActionHandlers {
  onViewDetails: (studentId: string, enrollmentId?: string) => void
  onMoveStudent: (studentId: string, enrollmentId?: string) => void
  onWithdrawStudent: (studentId: string, enrollmentId?: string) => void
  onKickStudent: (studentId: string, enrollmentId?: string) => void
  onAddAlert: (studentId: string, enrollmentId?: string) => void
  onRemoveStudent: (studentId: string, enrollmentId?: string) => void
}

export interface StudentsSortConfig {
  sortBy: 'studentName' | 'course' | 'overallMark' | 'absenceCount' | 'alertCount' | null
  sortOrder: 'asc' | 'desc'
}

export interface StudentsTableFilters {
  StudentName?: string
  SortBy?: string
  SortOrder?: string
  Page?: number
  Limit?: number
}