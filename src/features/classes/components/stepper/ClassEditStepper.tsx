import { useTranslation } from 'react-i18next'
import { useUpdateClass } from '../../api'
import {
  classCreationStep1Schema,
  classCreationStep2Schema,
} from '../../schemas'
import { ClassInformationStep } from './ClassInformationStep'
import { ClassSettingsStep } from './ClassSettingsStep'
import type { ClassCreationData, ClassDetailResponseDto } from '../../types'
import {
  transformApiToFormData,
  transformFormToUpdateData,
} from '../../utils/class-data-transformers'
import { Stepper, useStepperConfig } from '@/components/shared/stepper'
import { showSuccessToast, showErrorToast } from '@/lib/toast'

interface ClassEditStepperProps {
  classData: ClassDetailResponseDto
  onSuccess?: (classId: string) => void
  onCancel?: () => void
}

export function ClassEditStepper({
  classData,
  onSuccess,
  onCancel,
}: ClassEditStepperProps) {
  const { t } = useTranslation()
  const updateClassMutation = useUpdateClass(classData.id!)

  // Transform API data to form data
  const initialFormData = transformApiToFormData(classData)

  const steps = [
    {
      id: 'class-information',
      title: t('classes.stepper.steps.classInformation.title'),
      description: t('classes.stepper.steps.classInformation.description'),
      component: ClassInformationStep,
      validationSchema: classCreationStep1Schema,
    },
    {
      id: 'class-settings',
      title: t('classes.stepper.steps.classSettings.title'),
      description: t('classes.stepper.steps.classSettings.description'),
      component: ClassSettingsStep,
      validationSchema: classCreationStep2Schema,
    },
  ]

  const stepperConfig = useStepperConfig<ClassCreationData>({
    steps,
    initialData: initialFormData,
    allowFreeNavigation: true, // Enable free navigation for edit mode
  })

  const handleComplete = async () => {
    try {
      stepperConfig.setIsLoading(true)

      const updateData = transformFormToUpdateData(stepperConfig.data)

      const result = await updateClassMutation.mutateAsync(updateData)

      showSuccessToast(t('classes.notifications.updateSuccess'))

      if (result.id) {
        onSuccess?.(result.id)
      }
    } catch (error) {
      console.error('Failed to update class:', error)
      showErrorToast(t('classes.notifications.updateError'))
    } finally {
      stepperConfig.setIsLoading(false)
    }
  }

  const handleSaveAndExit = async () => {
    try {
      stepperConfig.setIsLoading(true)

      const updateData = transformFormToUpdateData(stepperConfig.data)

      await updateClassMutation.mutateAsync(updateData)

      showSuccessToast(t('classes.notifications.updateSuccess'))
      onSuccess?.(classData.id!)
    } catch (error) {
      console.error('Failed to save class:', error)
      showErrorToast(t('classes.notifications.updateError'))
    } finally {
      stepperConfig.setIsLoading(false)
    }
  }

  return (
    <Stepper
      steps={steps}
      currentStep={stepperConfig.currentStep}
      data={stepperConfig.data}
      stepValidation={stepperConfig.stepValidation}
      onStepChange={stepperConfig.goToStep}
      onDataChange={stepperConfig.updateData}
      onValidationChange={stepperConfig.updateStepValidation}
      onNext={stepperConfig.nextStep}
      onPrevious={stepperConfig.previousStep}
      onComplete={handleComplete}
      onCancel={onCancel}
      isLoading={stepperConfig.isLoading}
      className="shadow-sm border border-gray-100 h-full"
      allowStepNavigation={true}
      allowFreeNavigation={true}
      customActions={[
        {
          label: t('classes.actions.saveAndExit'),
          onClick: handleSaveAndExit,
          variant: 'outline',
        },
      ]}
    />
  )
}
