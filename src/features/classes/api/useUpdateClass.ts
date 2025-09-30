import { useMutation, useQueryClient } from '@tanstack/react-query'
import { CLASSES_ENDPOINTS } from '../constants'
import { classKeys } from './useClasses'
import type { ClassDetailResponseDto, UpdateClassRequestDto } from '../types'
import api from '@/lib/api'

export const useUpdateClass = (id: string) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (
      data: UpdateClassRequestDto,
    ): Promise<ClassDetailResponseDto> => {
      const { data: response } = await api.put(
        CLASSES_ENDPOINTS.UPDATE_CLASS(id),
        data,
      )
      return response
    },
    onSuccess: () => {
      // Invalidate both lists and specific class detail
      queryClient.invalidateQueries({ queryKey: classKeys.lists() })
      queryClient.invalidateQueries({ queryKey: classKeys.detail(id) })
    },
  })
}
