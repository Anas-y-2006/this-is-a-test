import { useMutation, useQueryClient } from '@tanstack/react-query'
import { CLASSES_ENDPOINTS } from '../constants/classes-endpoints'
import type { MoveStudentRequestDto } from '../types'
import { classStudentsKeys } from './useClassStudents'
import { classKeys } from './useClasses'
import api from '@/lib/api'

interface MoveStudentParams extends MoveStudentRequestDto {
  classId: string
  enrollmentId: string
  studentId: string
}

export const useMoveStudent = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({ classId, enrollmentId, studentId, ...moveData }: MoveStudentParams): Promise<void> => {
      await api.put(CLASSES_ENDPOINTS.MOVE_STUDENT(classId, enrollmentId), moveData)
    },
    onSuccess: (_, { classId, targetClassId }) => {
      // Invalidate relevant queries to refresh data
      queryClient.invalidateQueries({ queryKey: classStudentsKeys.lists() })
      queryClient.invalidateQueries({ queryKey: classKeys.detail(classId) })
      queryClient.invalidateQueries({ queryKey: classKeys.detail(targetClassId.toString()) })
      queryClient.invalidateQueries({ queryKey: classKeys.all })
    },
  })
}