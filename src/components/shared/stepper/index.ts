// Main components
export { Stepper } from './components/Stepper'
export { StepperHeader } from './components/StepperHeader'
export { StepperContent } from './components/StepperContent'
export { StepperFooter } from './components/StepperFooter'

// Hooks
export { useStepperConfig } from './hooks/useStepperConfig'
export { createStepperStore } from './hooks/createStepperStore'

// Types
export type {
  StepConfig,
  StepComponentProps,
  StepperConfig,
} from './types/type'
export type { StepperProps, StepperAction } from './components/Stepper'
export type { UseStepperConfigProps } from './hooks/useStepperConfig'
