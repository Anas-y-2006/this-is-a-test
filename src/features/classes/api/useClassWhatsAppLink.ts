import { useQuery } from '@tanstack/react-query'
import { CLASSES_ENDPOINTS } from '../constants'
import { classKeys } from './useClasses'
import type { WhatsAppLinkResponseDto } from '../types'
import api from '@/lib/api'

interface UseClassWhatsAppLinkOptions {
  enabled?: boolean
}

export const useClassWhatsAppLink = (
  id: string,
  options: UseClassWhatsAppLinkOptions = {},
) => {
  const { enabled = true } = options

  return useQuery({
    queryKey: classKeys.whatsappLink(id),
    queryFn: async (): Promise<WhatsAppLinkResponseDto> => {
      const { data } = await api.get(CLASSES_ENDPOINTS.GET_WHATSAPP_LINK(id))
      return data
    },
    enabled: enabled && !!id,
  })
}
