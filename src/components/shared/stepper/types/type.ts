import type { z } from 'zod'

export interface StepComponentProps<TData> {
  data: TData
  isActive: boolean
  onDataChange: (data: Partial<TData>) => void
  onValidationChange: (isValid: boolean) => void
}

export interface StepConfig<TData> {
  id: string
  title: string
  description: string
  component: React.ComponentType<StepComponentProps<TData>>
  validationSchema?: z.ZodSchema
  isOptional?: boolean
}

export interface StepperConfig<TData = any> {
  steps: Array<StepConfig<TData>>
  initialData: TData
  persistKey?: string
  onComplete?: (data: TData) => void | Promise<void>
  allowSkipOptional?: boolean
}
