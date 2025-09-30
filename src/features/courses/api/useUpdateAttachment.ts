import { useMutation, useQueryClient } from '@tanstack/react-query'
import { COURSES_ENDPOINTS } from '../constants'
import { attachmentKeys } from './useAttachments'
import type { AttachmentDto } from '../types/attachment'
import api from '@/lib/api'

export const useUpdateAttachment = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({ id, attachmentData }: { id: number; attachmentData: AttachmentDto }): Promise<void> => {
      await api.put(COURSES_ENDPOINTS.ATTACHMENT_BY_ID(id), attachmentData)
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: attachmentKeys.all })
      queryClient.invalidateQueries({ queryKey: attachmentKeys.detail(variables.id) })
      if (variables.attachmentData.entity && variables.attachmentData.parentId) {
        queryClient.invalidateQueries({
          queryKey: attachmentKeys.byEntity(variables.attachmentData.entity, variables.attachmentData.parentId),
        })
      }
    },
  })
}