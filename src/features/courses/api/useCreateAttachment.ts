import { useMutation, useQueryClient } from '@tanstack/react-query'
import { COURSES_ENDPOINTS } from '../constants'
import { attachmentKeys } from './useAttachments'
import type { AttachmentDto, AttachmentResponseDto } from '../types/attachment'
import api from '@/lib/api'

export const useCreateAttachment = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (attachmentData: AttachmentDto): Promise<AttachmentResponseDto> => {
      const { data } = await api.post(COURSES_ENDPOINTS.ATTACHMENTS, attachmentData)
      return data
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: attachmentKeys.all })
      if (data.entity && data.parentId) {
        queryClient.invalidateQueries({
          queryKey: attachmentKeys.byEntity(data.entity, data.parentId),
        })
      }
    },
  })
}