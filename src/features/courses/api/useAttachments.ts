import { useQuery } from '@tanstack/react-query'
import { COURSES_ENDPOINTS } from '../constants'
import type { AttachmentResponseDto } from '../types/attachment'
import api from '@/lib/api'

export const attachmentKeys = {
  all: ['attachments'] as const,
  lists: () => [...attachmentKeys.all, 'list'] as const,
  list: (filters: string) => [...attachmentKeys.lists(), { filters }] as const,
  details: () => [...attachmentKeys.all, 'detail'] as const,
  detail: (id: number) => [...attachmentKeys.details(), id] as const,
  byEntity: (entity: string, parentId: number) =>
    [...attachmentKeys.all, 'entity', entity, parentId] as const,
}

interface UseAttachmentsOptions {
  enabled?: boolean
}

export const useAttachments = (options: UseAttachmentsOptions = {}) => {
  return useQuery({
    queryKey: attachmentKeys.lists(),
    queryFn: async (): Promise<Array<AttachmentResponseDto>> => {
      const { data } = await api.get(COURSES_ENDPOINTS.ATTACHMENTS)
      return data
    },
    enabled: options.enabled,
  })
}

interface UseAttachmentsByEntityOptions {
  enabled?: boolean
}

export const useAttachmentsByEntity = (
  entity: string,
  parentId: number,
  options: UseAttachmentsByEntityOptions = {}
) => {
  return useQuery({
    queryKey: attachmentKeys.byEntity(entity, parentId),
    queryFn: async (): Promise<Array<AttachmentResponseDto>> => {
      const { data } = await api.get(
        COURSES_ENDPOINTS.ATTACHMENTS_BY_ENTITY(entity, parentId)
      )
      return data
    },
    enabled: options.enabled && !!entity && !!parentId,
  })
}

export const useAttachment = (id: number, options: UseAttachmentsOptions = {}) => {
  return useQuery({
    queryKey: attachmentKeys.detail(id),
    queryFn: async (): Promise<AttachmentResponseDto> => {
      const { data } = await api.get(COURSES_ENDPOINTS.ATTACHMENT_BY_ID(id))
      return data
    },
    enabled: options.enabled && !!id,
  })
}