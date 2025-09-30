export interface AssignmentDisplayData {
  id: string
  title: string
  dueDate: string
  status: 'pending' | 'submitted' | 'graded'
  submissionCount: number
  totalStudents: number
}

export interface AssignmentFilters {
  Title?: string
  Status?: string
  Page?: number
  Limit?: number
}

export interface UseClassAssignmentsOptions extends AssignmentFilters {
  enabled?: boolean
}