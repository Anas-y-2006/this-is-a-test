import { useTranslation } from 'react-i18next'
import { GenericModal } from './GenericModal'

interface ConfirmationModalProps {
  open: boolean
  onClose: () => void
  onConfirm: () => void
  title: string
  description: string
  confirmText?: string
  cancelText?: string
  isDestructive?: boolean
  isLoading?: boolean
}

export function ConfirmationModal({
  open,
  onClose,
  onConfirm,
  title,
  description,
  confirmText,
  cancelText,
  isDestructive = false,
  isLoading = false,
}: ConfirmationModalProps) {
  const { t } = useTranslation()

  return (
    <GenericModal
      isOpen={open}
      onClose={onClose}
      title={title}
      maxWidth="500px"
      primaryAction={{
        label: isLoading
          ? t('common.loading')
          : confirmText || t('common.save'),
        onClick: onConfirm,
        disabled: isLoading,
        loading: isLoading,
      }}
      className={isDestructive ? 'destructive-modal' : undefined}
      secondaryAction={{
        label: cancelText || t('common.cancel'),
        onClick: onClose,
        disabled: isLoading,
      }}
    >
      <div className="text-[14px] font-normal text-[#5c5c5c] leading-[20px] text-right">
        {description}
      </div>
    </GenericModal>
  )
}