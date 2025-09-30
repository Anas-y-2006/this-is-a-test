import { useTranslation } from 'react-i18next'
import { initialCourseCreationData } from '../../stores/course-creation-store'
import { useCreateCourse, useCreateLevel } from '../../api'
import {
  courseInformationStepSchema,
  levelsStepSchema,
} from '../../schemas'
import { CourseInformationStep } from './CourseInformationStep'
import { LevelsStep } from './LevelsStep'
import type { CourseData } from '../../types/course'
import { Stepper, useStepperConfig } from '@/components/shared/stepper'

interface CourseCreationStepperProps {
  onSuccess?: (courseId: string) => void
  onCancel?: () => void
}

export function CourseCreationStepper({
  onSuccess,
  onCancel,
}: CourseCreationStepperProps) {
  const { t } = useTranslation()
  const createCourseMutation = useCreateCourse()
  const createLevelMutation = useCreateLevel()

  const steps = [
    {
      id: 'course-information',
      title: t('courses.stepper.steps.courseInformation', 'معلومات الدورة'),
      description: t('courses.stepper.steps.courseInformationDesc', 'أدخل المعلومات الأساسية للدورة'),
      component: CourseInformationStep,
      validationSchema: courseInformationStepSchema,
    },
    {
      id: 'levels',
      title: t('courses.stepper.steps.levels', 'المستويات'),
      description: t('courses.stepper.steps.levelsDesc', 'أضف مستويات الدورة'),
      component: LevelsStep,
      validationSchema: levelsStepSchema,
    },
  ]

  const stepperConfig = useStepperConfig<CourseData>({
    steps,
    initialData: initialCourseCreationData,
  })

  const handleComplete = async () => {
    try {
      stepperConfig.setIsLoading(true)

      // Prepare course data for API
      const courseData = {
        courseName: stepperConfig.data.courseInfo.courseName,
        description: stepperConfig.data.courseInfo.description,
        categoryId: Number(stepperConfig.data.courseInfo.categoryId),
        defaultSuccessMark: stepperConfig.data.courseInfo.defaultSuccessMark,
        classesPerWeek: stepperConfig.data.courseInfo.classesPerWeek,
        backgroundImageURL: stepperConfig.data.courseInfo.backgroundImageURL || null,
        isActive: true,
      }

      // Create the course
      const courseResult = await createCourseMutation.mutateAsync(courseData)

      if (!courseResult || !courseResult.courseId) {
        throw new Error('Failed to create course - no course ID returned')
      }

      // Create levels for the course
      const levelPromises = stepperConfig.data.levels
        .filter((level) => !level.isEditing) // Only create completed levels
        .map((level) =>
          createLevelMutation.mutateAsync({
            levelName: level.name,
            courseId: courseResult.courseId,
          })
        )

      await Promise.all(levelPromises)

      // Success callback
      if (onSuccess) {
        onSuccess(courseResult.courseId.toString())
      }
    } catch (error) {
      console.error('Failed to create course:', error)
      // TODO: Add proper error handling/notification
      throw error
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