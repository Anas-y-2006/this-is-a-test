export interface ExamDisplayData {
  id: string
  name: string
  date: string
  duration: string
  status: 'scheduled' | 'completed' | 'cancelled'
  averageScore?: number
}

export interface ExamFilters {
  ExamName?: string
  Status?: string
  Page?: number
  Limit?: number
}

export interface UseClassExamsOptions extends ExamFilters {
  enabled?: boolean
}