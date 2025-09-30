import { useTranslation } from 'react-i18next'
import { GenericModal } from './GenericModal'

interface AlertModalProps {
  open: boolean
  onClose: () => void
  title: string
  description: string
  confirmText?: string
}

export function AlertModal({
  open,
  onClose,
  title,
  description,
  confirmText,
}: AlertModalProps) {
  const { t } = useTranslation()

  return (
    <GenericModal
      isOpen={open}
      onClose={onClose}
      title={title}
      maxWidth="500px"
      primaryAction={{
        label: confirmText || t('common.ok', 'OK'),
        onClick: onClose,
        disabled: false,
      }}
    >
      <div className="text-[14px] font-normal text-[#5c5c5c] leading-[20px] text-right">
        {description}
      </div>
    </GenericModal>
  )
}