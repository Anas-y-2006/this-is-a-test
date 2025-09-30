import { useCallback, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { CourseInformationStep } from '../steps/CourseInformationStep'
import { LevelsStep } from '../steps/LevelsStep'
import type { CourseData } from '../../types/course'
import { PageLayout } from '@/components/layout/PageLayout'
import { PageHeader } from '@/components/shared'
import { createStepperStore } from '@/components/shared/stepper/hooks/createStepperStore'

export const CourseCreationPage = () => {
  const { t } = useTranslation()

  const initialData = useMemo(
    () =>
      ({
        courseInfo: {
          courseName: '',
          category: '',
          successMark: '',
          weeklyMeetings: '',
          description: '',
        },
        levels: [],
      }) as CourseData,
    [],
  )

  const handleComplete = useCallback(
    async (data: CourseData) => {
      console.log(t('courses.creation.messages.completed'), data)
      alert(t('courses.creation.messages.success'))
    },
    [t],
  )

  const stepperConfig = useMemo(
    () => ({
      steps: [
        {
          id: 'course-info',
          title: t('courses.creation.steps.courseInfo'),
          description: t('courses.creation.steps.courseInfoDesc'),
          component: CourseInformationStep,
        },
        {
          id: 'levels',
          title: t('courses.creation.steps.levels'),
          description: t('courses.creation.steps.levelsDesc'),
          component: LevelsStep,
        },
      ],
      initialData,
      persistKey: 'course-creation-draft',
      onComplete: handleComplete,
    }),
    [t, initialData, handleComplete],
  )

  const store = useMemo(
    () => createStepperStore(stepperConfig),
    [stepperConfig],
  )

  const handleBackClick = useCallback(() => {
    console.log(t('common.back'))
  }, [t])

  const handleSaveAsDraft = useCallback(() => {
    const currentData = store().data
    localStorage.setItem('course-draft-manual', JSON.stringify(currentData))
    alert(t('courses.creation.buttons.draftSaved'))
  }, [store, t])

  const customActions = useMemo(
    () => (
      <button
        onClick={handleSaveAsDraft}
        className="px-4 py-2 text-sm font-medium text-[#005e75] bg-[#005E75]/20 hover:bg-[#005e7508] rounded-lg border-none transition-all duration-200"
      >
        {t('courses.creation.buttons.saveAsDraft')}
      </button>
    ),
    [handleSaveAsDraft, t],
  )

  return (
    <PageLayout>
      <PageHeader
        title={t('courses.creation.header.title')}
        description={t('courses.creation.header.description')}
        showBackButton={true}
        onBackClick={handleBackClick}
      />
      {/* 
      <ReusableStepper
        config={stepperConfig}
        store={store}
        className="mt-6 w-full"
        customActions={customActions}
      /> */}
    </PageLayout>
  )
}
