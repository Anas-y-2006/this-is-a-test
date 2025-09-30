import React from 'react'
import { X } from '@/components/icons'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface GenericModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
  subtitle?: string
  children: React.ReactNode
  primaryAction?: {
    label: string
    onClick: () => void
    disabled?: boolean
    loading?: boolean
  }
  secondaryAction?: {
    label: string
    onClick: () => void
    disabled?: boolean
  }
  showCloseButton?: boolean
  maxWidth?: string
  className?: string
}

export function GenericModal({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  primaryAction,
  secondaryAction,
  showCloseButton = true,
  maxWidth = '500px',
  className,
}: GenericModalProps) {
  if (!isOpen) return null

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose()
    }
  }

  const handleKeyDown = React.useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      }
    },
    [onClose],
  )

  React.useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'

      return () => {
        document.removeEventListener('keydown', handleKeyDown)
        document.body.style.overflow = 'unset'
      }
    }
  }, [isOpen, handleKeyDown])

  return (
    <div
      className="fixed inset-0 z-50 bg-[rgba(51,51,51,0.24)]"
      onClick={handleOverlayClick}
    >
      <div
        className={cn(
          'fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-[20px] shadow-[0px_16px_32px_-12px_rgba(14,18,27,0.1)] border border-[#ebebeb]',
          className,
        )}
        style={{ width: maxWidth }}
      >
        {/* Modal Header */}
        <div className="relative border-b border-[#ebebeb]">
          <div className="flex items-center justify-between gap-4 px-5 py-4">
            <div className="flex-1 text-right">
              <h2 className="text-[14px] font-medium text-neutral-900 leading-[20px] tracking-[-0.084px]">
                {title}
              </h2>
              {subtitle && (
                <p className="text-[12px] font-normal text-[#5c5c5c] leading-[16px] mt-1">
                  {subtitle}
                </p>
              )}
            </div>
            {showCloseButton && (
              <button
                onClick={onClose}
                className="flex items-center justify-center p-[2px] rounded-[6px] hover:bg-gray-100 transition-colors"
              >
                <X size={20} className="text-[#5c5c5c]" />
              </button>
            )}
          </div>
        </div>

        {/* Modal Content */}
        <div className="p-6">{children}</div>

        {/* Modal Footer */}
        {(primaryAction || secondaryAction) && (
          <div className="border-t border-[#ebebeb] px-5 py-4">
            <div className="flex rtl:justify-end gap-3 items-center">
              {secondaryAction && (
                <Button
                  variant="outline"
                  onClick={secondaryAction.onClick}
                  disabled={secondaryAction.disabled}
                  className="bg-white border border-[#005e75] text-[#005e75] hover:bg-gray-50 text-[14px] font-medium leading-[20px] tracking-[-0.084px] px-4 py-2 rounded-[8px]"
                >
                  {secondaryAction.label}
                </Button>
              )}

              {primaryAction && (
                <Button
                  onClick={primaryAction.onClick}
                  disabled={primaryAction.disabled || primaryAction.loading}
                  className={cn(
                    'text-white text-[14px] font-medium leading-[20px] tracking-[-0.084px] px-4 py-2 rounded-[8px]',
                    className?.includes('destructive-modal')
                      ? 'bg-red-600 hover:bg-red-700'
                      : 'bg-[#005e75] hover:bg-[#005e75]/90',
                  )}
                >
                  {primaryAction.loading
                    ? 'جاري الحفظ...'
                    : primaryAction.label}
                </Button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
