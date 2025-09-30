import { useMutation, useQueryClient } from '@tanstack/react-query'
import { CLASSES_ENDPOINTS } from '../constants/classes-endpoints'
import type { AddStudentToClassRequestDto } from '../types'
import { classStudentsKeys } from './useClassStudents'
import { classKeys } from './useClasses'
import api from '@/lib/api'

interface AddStudentToClassParams extends AddStudentToClassRequestDto {
  classId: string
}

export const useAddStudentToClass = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({ classId, ...studentData }: AddStudentToClassParams): Promise<void> => {
      await api.post(CLASSES_ENDPOINTS.ADD_STUDENT_TO_CLASS(classId), studentData)
    },
    onSuccess: (_, { classId }) => {
      // Invalidate relevant queries to refresh data
      queryClient.invalidateQueries({ queryKey: classStudentsKeys.lists() })
      queryClient.invalidateQueries({ queryKey: classKeys.detail(classId) })
      queryClient.invalidateQueries({ queryKey: classKeys.all })
    },
  })
}