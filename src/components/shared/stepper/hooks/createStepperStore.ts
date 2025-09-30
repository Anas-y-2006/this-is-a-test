import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { StepConfig, StepperConfig } from '../types/type'

export interface StepperStore<TData> {
  currentStep: number
  data: TData
  stepValidation: Record<number, boolean>
  isLoading: boolean

  setCurrentStep: (step: number) => void
  updateData: (data: Partial<TData>) => void
  setStepValidation: (step: number, isValid: boolean) => void
  nextStep: () => void
  prevStep: () => void
  reset: () => void
  canGoToStep: (step: number, steps: Array<StepConfig<TData>>) => boolean
  setLoading: (loading: boolean) => void
}

export function createStepperStore<TData>(config: StepperConfig<TData>) {
  const storeLogic = (set: any, get: any): StepperStore<TData> => ({
    currentStep: 0,
    data: config.initialData,
    stepValidation: {},
    isLoading: false,

    // Actions
    setCurrentStep: (step: number) => {
      const { canGoToStep } = get()
      if (canGoToStep(step, config.steps)) {
        set({ currentStep: step })
      }
    },

    updateData: (newData: Partial<TData>) =>
      set((state: any) => ({
        data: { ...state.data, ...newData } as TData,
      })),

    setStepValidation: (step: number, isValid: boolean) =>
      set((state: any) => ({
        stepValidation: { ...state.stepValidation, [step]: isValid },
      })),

    nextStep: () => {
      const { currentStep, stepValidation } = get()
      const currentStepConfig = config.steps[currentStep]

      if (currentStepConfig.isOptional || stepValidation[currentStep]) {
        if (currentStep < config.steps.length - 1) {
          set({ currentStep: currentStep + 1 })
        }
      }
    },

    prevStep: () => {
      const { currentStep } = get()
      if (currentStep > 0) {
        set({ currentStep: currentStep - 1 })
      }
    },

    canGoToStep: (step: number, steps: Array<StepConfig<TData>>) => {
      const { stepValidation } = get()
      if (step === 0) return true

      for (let i = 0; i < step; i++) {
        const stepConfig = steps[i]
        if (!stepConfig.isOptional && !stepValidation[i]) {
          return false
        }
      }
      return true
    },

    setLoading: (loading: boolean) => set({ isLoading: loading }),

    reset: () =>
      set({
        currentStep: 0,
        data: config.initialData,
        stepValidation: {},
        isLoading: false,
      }),
  })

  if (config.persistKey) {
    return create<StepperStore<TData>>()(
      persist(storeLogic, {
        name: config.persistKey,

        partialize: (state) => ({
          currentStep: state.currentStep,
          data: state.data,
          stepValidation: state.stepValidation,
        }),
      }),
    )
  } else {
    return create<StepperStore<TData>>()(storeLogic)
  }
}
