import React from 'react'
import { useTranslation } from 'react-i18next'
import { StepperHeader } from './StepperHeader'
import { StepperContent } from './StepperContent'
import { StepperFooter } from './StepperFooter'
import type { StepConfig } from '../types/type'
import { cn } from '@/lib/utils'

export interface StepperAction {
  label: string
  onClick: () => void
  disabled?: boolean
  variant?: 'primary' | 'secondary' | 'outline'
  loading?: boolean
}

export interface StepperProps<TData> {
  steps: Array<StepConfig<TData>>
  currentStep: number
  data: TData
  stepValidation: Record<number, boolean>
  onStepChange: (step: number) => void
  onDataChange: (data: Partial<TData>) => void
  onValidationChange: (step: number, isValid: boolean) => void
  onNext?: () => void
  onPrevious?: () => void
  onComplete?: () => void
  onCancel?: () => void
  isLoading?: boolean
  className?: string

  // Customizable sections
  customHeader?: React.ReactNode
  customFooter?: React.ReactNode
  customActions?: Array<StepperAction>

  // Display options
  showStepNumbers?: boolean
  showProgressBar?: boolean
  allowStepNavigation?: boolean
  allowFreeNavigation?: boolean
}

export function Stepper<TData>({
  steps,
  currentStep,
  data,
  stepValidation,
  onStepChange,
  onDataChange,
  onValidationChange,
  onNext,
  onPrevious,
  onComplete,
  onCancel,
  isLoading = false,
  className,
  customHeader,
  customFooter,
  customActions,
  showStepNumbers = true,
  showProgressBar = true,
  allowStepNavigation = true,
  allowFreeNavigation = false,
}: StepperProps<TData>) {
  const { i18n } = useTranslation()
  const isRtl = i18n.language === 'ar'

  const currentStepConfig = steps[currentStep]
  const isLastStep = currentStep === steps.length - 1
  const isFirstStep = currentStep === 0
  const canProceed =
    currentStepConfig?.isOptional || stepValidation[currentStep]

  const handleStepClick = (step: number) => {
    if (allowStepNavigation) {
      if (allowFreeNavigation || step <= currentStep) {
        onStepChange(step)
      }
    }
  }

  const handleNext = () => {
    if (isLastStep && onComplete) {
      onComplete()
    } else if (onNext) {
      onNext()
    } else if (currentStep < steps.length - 1) {
      onStepChange(currentStep + 1)
    }
  }

  const handlePrevious = () => {
    if (onPrevious) {
      onPrevious()
    } else if (currentStep > 0) {
      onStepChange(currentStep - 1)
    }
  }

  return (
    <div
      className={cn(
        'w-full bg-white rounded-[6px] shadow-sm border border-gray-100 h-full flex flex-col',
        className,
      )}
    >
      {/* Header Section */}
      {customHeader || (
        <StepperHeader
          steps={steps}
          currentStep={currentStep}
          stepValidation={stepValidation}
          onStepClick={handleStepClick}
          allowStepNavigation={allowStepNavigation}
          showStepNumbers={showStepNumbers}
          showProgressBar={showProgressBar}
          isRtl={isRtl}
        />
      )}

      {/* Content Section */}
      <StepperContent className="flex-1">
        {currentStepConfig && (
          <currentStepConfig.component
            data={data}
            onDataChange={onDataChange}
            onValidationChange={(isValid) =>
              onValidationChange(currentStep, isValid)
            }
            isActive={true}
          />
        )}
      </StepperContent>

      {/* Footer Section */}
      {customFooter || (
        <StepperFooter
          isFirstStep={isFirstStep}
          isLastStep={isLastStep}
          canProceed={canProceed}
          isLoading={isLoading}
          onNext={handleNext}
          onPrevious={handlePrevious}
          onCancel={onCancel}
          customActions={customActions}
          isRtl={isRtl}
        />
      )}
    </div>
  )
}
