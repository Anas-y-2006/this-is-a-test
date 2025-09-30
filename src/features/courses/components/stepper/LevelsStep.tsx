import { useCallback, useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { RiAddLine } from 'react-icons/ri'
import { z } from 'zod'

import { LevelForm } from '../LevelForm'
import { Level as LevelComponent } from '../Level'
import type { FC } from 'react'
import type { StepComponentProps } from '@/components/shared/stepper/types/type'
import type { CourseData, Level, LevelFormData } from '../../types/course'
import { Button } from '@/components/ui'

export const LevelsStep: FC<StepComponentProps<CourseData>> = ({
  data,
  onDataChange,
  onValidationChange,
  isActive,
}) => {
  const { t } = useTranslation()

  const createLevelSchema = () => {
    return z.object({
      name: z
        .string()
        .min(1, t('courses.creation.validation.level.name.required')),
      meetings: z
        .number()
        .min(1, t('courses.creation.validation.level.meetings.minimum'))
        .max(10, t('courses.creation.validation.level.meetings.maximum')),
      passingMark: z
        .number()
        .min(0, t('courses.creation.validation.level.passingMark.minimum'))
        .max(100, t('courses.creation.validation.level.passingMark.maximum')),
    })
  }

  const levelSchema = createLevelSchema()

  const prevValidationRef = useRef<boolean | null>(null)

  const handleValidationChange = useCallback(
    (isValid: boolean) => {
      if (prevValidationRef.current !== isValid) {
        prevValidationRef.current = isValid
        onValidationChange(isValid)
      }
    },
    [onValidationChange],
  )

  useEffect(() => {
    const validLevels = data.levels.filter((level) => !level.isEditing)
    const hasValidLevels =
      validLevels.length > 0 &&
      validLevels.every((level) => levelSchema.safeParse(level).success)

    handleValidationChange(hasValidLevels)
  }, [
    data.levels.length,
    data.levels.map((l) => l.isEditing).join(','),
    handleValidationChange,
    levelSchema,
  ])

  const addNewLevel = useCallback(() => {
    const newLevel: Level = {
      id: `level-${Date.now()}`,
      name: '',
      weeklyMeeting: 0,
      passingMark: 0,
      isEditing: true,
    }

    onDataChange({
      levels: [...data.levels, newLevel],
    })
  }, [data.levels, onDataChange])

  const updateLevel = useCallback(
    (id: string, levelData: LevelFormData) => {
      const validationResult = levelSchema.safeParse(levelData)

      if (!validationResult.success) {
        console.error(
          t('courses.creation.validation.level.general.error'),
          validationResult.error,
        )
        return
      }

      const updatedLevels = data.levels.map((level) =>
        level.id === id ? { ...level, ...levelData, isEditing: false } : level,
      )

      onDataChange({
        levels: updatedLevels,
      })
    },
    [data.levels, onDataChange, levelSchema, t],
  )

  const editLevel = useCallback(
    (id: string) => {
      const updatedLevels = data.levels.map((level) =>
        level.id === id ? { ...level, isEditing: true } : level,
      )

      onDataChange({
        levels: updatedLevels,
      })
    },
    [data.levels, onDataChange],
  )

  const deleteLevel = useCallback(
    (id: string) => {
      const updatedLevels = data.levels.filter((level) => level.id !== id)

      onDataChange({
        levels: updatedLevels,
      })
    },
    [data.levels, onDataChange],
  )

  const cancelEdit = useCallback(
    (id: string) => {
      const level = data.levels.find((l) => l.id === id)
      if (level && !level.name && !level.weeklyMeeting && !level.passingMark) {
        deleteLevel(id)
        return
      }

      const updatedLevels = data.levels.map((levelItem) =>
        levelItem.id === id ? { ...levelItem, isEditing: false } : levelItem,
      )

      onDataChange({
        levels: updatedLevels,
      })
    },
    [data.levels, onDataChange, deleteLevel],
  )

  const handleLevelSubmit = useCallback(
    (id: string, levelData: LevelFormData) => {
      updateLevel(id, levelData)
    },
    [updateLevel],
  )

  const handleLevelCancel = useCallback(
    (id: string) => {
      cancelEdit(id)
    },
    [cancelEdit],
  )

  const containerClasses = `transition-all duration-300 ${
    isActive
      ? 'opacity-100 transform translate-x-0'
      : 'opacity-50 transform translate-x-4'
  }`

  return (
    <div className={containerClasses}>
      <div className="flex flex-col gap-4 bg-white w-full">
        {data.levels.map((level) =>
          level.isEditing ? (
            <LevelForm
              key={level.id}
              initialData={{
                name: level.name,
                meetings: level.weeklyMeeting,
                passingMark: level.passingMark,
              }}
              onSubmit={(levelData) => handleLevelSubmit(level.id, levelData)}
              onCancel={() => handleLevelCancel(level.id)}
              isNew={!level.name && !level.weeklyMeeting && !level.passingMark}
            />
          ) : (
            <LevelComponent
              key={level.id}
              title={level.name}
              badges={[
                {
                  icon: 'tabler:clipboard-list',
                  text: `${level.weeklyMeeting} ${level.weeklyMeeting > 1 ? t('courses.creation.levels.weeklymeetings') : t('courses.creation.levels.weeklymeeting')}`,
                },
                {
                  icon: 'tabler:checkbox',
                  text: `${t('courses.creation.levels.successmark')} ${level.passingMark}%`,
                },
              ]}
              levelActions={[
                {
                  label: t('common.edit'),
                  onClick: () => editLevel(level.id),
                  icon: 'tabler:pencil',
                  showSeparator: true,
                },
                {
                  label: t('common.delete'),
                  onClick: () => deleteLevel(level.id),
                  icon: 'tabler:trash',
                  destructive: true,
                },
              ]}
            />
          ),
        )}
      </div>

      <Button
        variant="outline"
        className="flex w-fit h-12 items-center justify-center gap-3 px-6 py-3 text-[#005e75] bg-[#005E75]/20 hover:bg-[#005e7508] rounded-lg overflow-hidden border-none transition-all duration-200 font-['IBM_Plex_Sans_Arabic'] font-medium mt-4"
        onClick={addNewLevel}
      >
        <RiAddLine className="relative w-4 h-4" />
        <span className="whitespace-nowrap">
          {t('courses.creation.levels.addnewlevel')}
        </span>
      </Button>
    </div>
  )
}