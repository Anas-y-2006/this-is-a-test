import { useTranslation } from 'react-i18next'
import type { StepperAction } from './Stepper'
import { Button } from '@/components/ui/button'
import { ArrowLeft, ArrowRight } from '@/components/icons'
import { cn } from '@/lib/utils'

interface StepperFooterProps {
  isFirstStep: boolean
  isLastStep: boolean
  canProceed: boolean
  isLoading: boolean
  onNext?: () => void
  onPrevious?: () => void
  onCancel?: () => void
  customActions?: Array<StepperAction>
  isRtl: boolean
  className?: string
}

export function StepperFooter({
  isFirstStep,
  isLastStep,
  canProceed,
  isLoading,
  onNext,
  onPrevious,
  onCancel,
  customActions,
  isRtl,
  className,
}: StepperFooterProps) {
  const { t } = useTranslation()

  const getButtonVariantClasses = (
    variant: StepperAction['variant'],
    disabled?: boolean,
  ) => {
    const baseClasses =
      'px-[10px] py-[10px] text-[14px] font-medium rounded-[10px] transition-colors duration-200'

    switch (variant) {
      case 'primary':
        return cn(
          baseClasses,
          'bg-[#005e75] hover:bg-[#004a5c] text-white',
          disabled && 'opacity-50 cursor-not-allowed hover:bg-[#005e75]',
        )
      case 'secondary':
        return cn(
          baseClasses,
          'bg-gray-600 hover:bg-gray-700 text-white',
          disabled && 'opacity-50 cursor-not-allowed hover:bg-gray-600',
        )
      case 'outline':
      default:
        return cn(
          baseClasses,
          'bg-white border border-[#ebebeb] text-[#5c5c5c] hover:bg-gray-50',
          disabled && 'opacity-50 cursor-not-allowed hover:bg-white',
        )
    }
  }

  const renderCustomAction = (action: StepperAction, index: number) => (
    <Button
      key={index}
      onClick={action.onClick}
      disabled={action.disabled || isLoading}
      className={getButtonVariantClasses(
        action.variant,
        action.disabled || isLoading,
      )}
    >
      {action.loading && (
        <div
          className={cn(
            'animate-spin rounded-full h-4 w-4 border-b-2 border-current mr-2',
            isRtl && 'mr-0 ml-2',
          )}
        />
      )}
      {action.label}
    </Button>
  )

  return (
    <div className={cn('p-6 pt-0', className)}>
      <div
        className={cn(
          'flex justify-between items-center',
          isRtl ? 'flex-row-reverse' : '',
        )}
      >
        {/* Primary Actions (Next, Previous, Complete) */}
        <div
          className={cn(
            'flex gap-2.5 items-center',
            isRtl ? 'flex-row-reverse' : '',
          )}
        >
          {/* Next/Complete Button */}
          {onNext && (
            <Button
              onClick={onNext}
              disabled={!canProceed || isLoading}
              className={getButtonVariantClasses(
                'primary',
                !canProceed || isLoading,
              )}
            >
              <div
                className={cn(
                  'flex items-center gap-2',
                  isRtl && 'flex-row-reverse',
                )}
              >
                {/* Loading spinner or arrow (RTL: show on left side) */}
                {isRtl && !isLastStep && !isLoading && (
                  <ArrowLeft size={16} color="currentColor" />
                )}

                {isLoading && (
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white" />
                )}

                {/* Button text */}
                <span>
                  {isLastStep
                    ? isLoading
                      ? t('stepper.buttons.processing', 'جاري المعالجة...')
                      : t('stepper.buttons.complete', 'إكمال')
                    : t('stepper.buttons.next', 'التالي')}
                </span>

                {/* Arrow (LTR: show on right side) */}
                {!isRtl && !isLastStep && !isLoading && (
                  <ArrowRight size={16} color="currentColor" />
                )}
              </div>
            </Button>
          )}

          {/* Previous Button */}
          {!isFirstStep && onPrevious && (
            <Button
              onClick={onPrevious}
              disabled={isLoading}
              className={getButtonVariantClasses('outline', isLoading)}
            >
              <div
                className={cn(
                  'flex items-center gap-2',
                  isRtl && 'flex-row-reverse',
                )}
              >
                {/* Arrow (LTR: show on left side, RTL: show on right side) */}
                {!isRtl && <ArrowLeft size={16} color="currentColor" />}

                {/* Button text */}
                <span>{t('stepper.buttons.previous', 'السابق')}</span>

                {/* Arrow (RTL: show on right side) */}
                {isRtl && <ArrowRight size={16} color="currentColor" />}
              </div>
            </Button>
          )}

          {/* Custom Actions */}
          {customActions?.map((action, index) =>
            renderCustomAction(action, index),
          )}
        </div>

        {/* Secondary Actions (Cancel, Reset, etc.) */}
        <div
          className={cn(
            'flex items-center gap-3',
            isRtl ? 'flex-row-reverse' : '',
          )}
        >
          {onCancel && (
            <Button
              onClick={onCancel}
              disabled={isLoading}
              className={getButtonVariantClasses('outline', isLoading)}
            >
              {t('stepper.buttons.cancel', 'إلغاء')}
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
