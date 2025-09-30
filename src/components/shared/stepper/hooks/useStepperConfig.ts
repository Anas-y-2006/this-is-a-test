import { useCallback, useState, useMemo } from 'react'
import type { StepConfig } from '../types/type'

export interface UseStepperConfigProps<TData> {
  steps: Array<StepConfig<TData>>
  initialData: TData
  initialStep?: number
  allowFreeNavigation?: boolean
}

export function useStepperConfig<TData>({
  steps,
  initialData,
  initialStep = 0,
  allowFreeNavigation = false,
}: UseStepperConfigProps<TData>) {
  const [currentStep, setCurrentStep] = useState(initialStep)
  const [data, setData] = useState<TData>(initialData)
  const [stepValidation, setStepValidation] = useState<Record<number, boolean>>(
    {},
  )
  const [isLoading, setIsLoading] = useState(false)

  const updateData = useCallback((updates: Partial<TData>) => {
    setData((prev) => ({ ...prev, ...updates }))
  }, [])

  const updateStepValidation = useCallback((step: number, isValid: boolean) => {
    setStepValidation((prev) => {
      // Only update if the validation state actually changed
      if (prev[step] === isValid) {
        return prev
      }
      return { ...prev, [step]: isValid }
    })
  }, [])

  const goToStep = useCallback(
    (step: number) => {
      if (step >= 0 && step < steps.length) {
        setCurrentStep(step)
      }
    },
    [steps.length],
  )

  const nextStep = useCallback(() => {
    if (currentStep < steps.length - 1) {
      setCurrentStep((prev) => prev + 1)
    }
  }, [currentStep, steps.length])

  const previousStep = useCallback(() => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1)
    }
  }, [currentStep])

  const resetStepper = useCallback(() => {
    setCurrentStep(initialStep)
    setData(initialData)
    setStepValidation({})
    setIsLoading(false)
  }, [initialStep, initialData])

  const canGoToStep = useCallback(
    (step: number) => {
      if (allowFreeNavigation) {
        return step >= 0 && step < steps.length
      }
      return step <= currentStep
    },
    [currentStep, allowFreeNavigation, steps.length],
  )

  const isStepValid = useCallback(
    (step: number) => {
      return steps[step]?.isOptional || stepValidation[step] === true
    },
    [steps, stepValidation],
  )

  // Use useMemo for computed values to prevent unnecessary recalculations
  const computedValues = useMemo(() => {
    const isLastStep = currentStep === steps.length - 1
    const isFirstStep = currentStep === 0
    const canProceed = steps[currentStep]?.isOptional || stepValidation[currentStep] === true
    const currentStepConfig = steps[currentStep]
    
    return {
      isLastStep,
      isFirstStep,
      canProceed,
      currentStepConfig,
    }
  }, [currentStep, steps, stepValidation])

  return {
    // State
    currentStep,
    data,
    stepValidation,
    isLoading,

    // Computed (using memoized values)
    ...computedValues,

    // Actions
    goToStep,
    nextStep,
    previousStep,
    updateData,
    updateStepValidation,
    resetStepper,
    setIsLoading,

    // Helpers
    canGoToStep,
    isStepValid,
  }
}
