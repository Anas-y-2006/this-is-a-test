import { useMutation, useQueryClient } from '@tanstack/react-query'
import { COURSES_ENDPOINTS } from '../constants'
import { attachmentKeys } from './useAttachments'
import api from '@/lib/api'

export const useDeleteAttachment = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (id: number): Promise<void> => {
      await api.delete(COURSES_ENDPOINTS.ATTACHMENT_BY_ID(id))
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: attachmentKeys.all })
    },
  })
}