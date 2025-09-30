import { useTranslation } from 'react-i18next'
import { initialClassCreationData } from '../../stores/class-creation-store'
import { useCreateClass } from '../../api'
import {
  classCreationStep1Schema,
  classCreationStep2Schema,
} from '../../schemas'
import { ClassInformationStep } from './ClassInformationStep'
import { ClassSettingsStep } from './ClassSettingsStep'
import type { ClassCreationData } from '../../types'
import { Stepper, useStepperConfig } from '@/components/shared/stepper'

interface ClassCreationStepperProps {
  onSuccess?: (classId: string) => void
  onCancel?: () => void
}

export function ClassCreationStepper({
  onSuccess,
  onCancel,
}: ClassCreationStepperProps) {
  const { t } = useTranslation()
  const createClassMutation = useCreateClass()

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
    initialData: initialClassCreationData,
  })

  const handleComplete = async () => {
    try {
      stepperConfig.setIsLoading(true)

      const createClassData = {
        className: stepperConfig.data.className,
        semesterId: stepperConfig.data.semesterId || undefined,
        courseIds: stepperConfig.data.courseIds,
        levelIds: stepperConfig.data.hasLevels ? [] : undefined,
        teacherId: stepperConfig.data.teacherId,
        academicSupervisorId:
          stepperConfig.data.academicSupervisorId || undefined,
        administrativeSupervisorId:
          stepperConfig.data.administrativeSupervisorId || undefined,
        maxStudents: stepperConfig.data.maxStudents,
        ageRestrictionFrom: stepperConfig.data.ageRestrictionFrom || undefined,
        ageRestrictionTo: stepperConfig.data.ageRestrictionTo || undefined,
        allowedGender: stepperConfig.data.allowedGender,
        learningMethod: stepperConfig.data.learningMethod,
        whatsAppGroupLink: stepperConfig.data.whatsAppGroupLink || undefined,
        schedule: stepperConfig.data.schedule
          .filter((day) => day.enabled && day.timeSlot)
          .map(
            (day) =>
              `${day.day}:${day.timeSlot!.startTime}-${day.timeSlot!.endTime}`,
          ),
      }

      const result = await createClassMutation.mutateAsync(createClassData)

      if (result.id) {
        onSuccess?.(result.id)
      }
    } catch (error) {
      console.error('Failed to create class:', error)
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
    />
  )
}
