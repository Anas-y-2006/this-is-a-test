import React from 'react'
import { useForm } from '@tanstack/react-form'
import { useTranslation } from 'react-i18next'
import type { LevelFormData } from '../types/level'
import { Button, Card, Input } from '@/components/ui'

interface LevelFormProps {
  initialData?: Partial<LevelFormData>
  onSubmit: (data: LevelFormData) => void
  onCancel: () => void
  isNew?: boolean
}

export const LevelForm: React.FC<LevelFormProps> = ({
  initialData = {},
  onSubmit,
  onCancel,
  isNew = false,
}) => {
  const { t } = useTranslation()

  const form = useForm({
    defaultValues: {
      name: initialData.name || '',
      meetings: initialData.meetings || 0,
      passingMark: initialData.passingMark || 0,
    },
    onSubmit: async ({ value }) => {
      onSubmit(value)
    },
  })

  const validateName = (value: string) => {
    if (!value.trim()) {
      return t('courses.creation.levels.form.errors.nameRequired')
    }
    if (value.trim().length < 3) {
      return t('courses.creation.levels.form.errors.nameMinLength')
    }
    return undefined
  }

  const validateMeetings = (value: number) => {
    if (!value) {
      return t('courses.creation.levels.form.errors.meetingsRequired')
    }

    if (isNaN(value) || value <= 0) {
      return t('courses.creation.levels.form.errors.meetingsPositive')
    }

    if (value > 20) {
      return t('courses.creation.levels.form.errors.meetingsMaxLimit')
    }
    return undefined
  }

  const validatePassingMark = (value: number) => {
    if (!value) {
      return t('courses.creation.levels.form.errors.passingMarkRequired')
    }

    if (isNaN(value) || value <= 0 || value > 100) {
      return t('courses.creation.levels.form.errors.passingMarkRange')
    }
    return undefined
  }

  return (
    <Card className="flex flex-col gap-4 p-5 relative w-full bg-white rounded-lg border border-gray-300 shadow-sm">
      <form
        onSubmit={(e) => {
          e.preventDefault()
          e.stopPropagation()
          form.handleSubmit()
        }}
        className="w-full"
      >
        {/* Form Fields */}
        <div className="flex gap-4 relative w-full mb-6">
          <form.Field
            name="name"
            validators={{
              onChange: ({ value }) => validateName(value),
            }}
            children={(field) => (
              <div className="flex flex-col h-20 gap-2 relative flex-1">
                <label className="text-sm font-medium text-gray-700 text-right mb-1 font-['IBM_Plex_Sans_Arabic']">
                  {t('courses.creation.levels.form.inputs.levelname')}
                </label>
                <Input
                  className={`flex items-center gap-2 p-3 w-full bg-white rounded-lg border text-right transition-all duration-200 font-['IBM_Plex_Sans_Arabic'] ${
                    field.state.meta.errors.length > 0
                      ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-200'
                      : 'border-gray-300 focus:border-teal-600 focus:ring-2 focus:ring-teal-100'
                  }`}
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  onBlur={field.handleBlur}
                  placeholder={t(
                    'courses.creation.levels.form.placeholders.levelName',
                  )}
                />
                {field.state.meta.errors.length > 0 && (
                  <span className="text-red-500 text-xs text-right mt-1 font-['IBM_Plex_Sans_Arabic']">
                    {field.state.meta.errors[0]}
                  </span>
                )}
              </div>
            )}
          />

          <form.Field
            name="meetings"
            validators={{
              onChange: ({ value }) => validateMeetings(value),
            }}
            children={(field) => (
              <div className="flex flex-col h-20 gap-2 relative flex-1">
                <label className="text-sm font-medium text-gray-700 text-right mb-1 font-['IBM_Plex_Sans_Arabic']">
                  {t('courses.creation.levels.form.inputs.meetings')}
                </label>
                <Input
                  className={`flex items-center gap-2 p-3 w-full bg-white rounded-lg border text-right transition-all duration-200 font-['IBM_Plex_Sans_Arabic'] ${
                    field.state.meta.errors.length > 0
                      ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-200'
                      : 'border-gray-300 focus:border-teal-600 focus:ring-2 focus:ring-teal-100'
                  }`}
                  value={field.state.value}
                  onChange={(e) => field.handleChange(+e.target.value)}
                  onBlur={field.handleBlur}
                  placeholder={t(
                    'courses.creation.levels.form.placeholders.meetings',
                  )}
                  type="number"
                  min="1"
                  max="20"
                />
                {field.state.meta.errors.length > 0 && (
                  <span className="text-red-500 text-xs mt-1 font-['IBM_Plex_Sans_Arabic']">
                    {field.state.meta.errors[0]}
                  </span>
                )}
              </div>
            )}
          />

          <form.Field
            name="passingMark"
            validators={{
              onChange: ({ value }) => validatePassingMark(value),
            }}
            children={(field) => (
              <div className="flex flex-col h-20 gap-2 relative flex-1">
                <label className="text-sm font-medium text-gray-700 text-right mb-1 font-['IBM_Plex_Sans_Arabic']">
                  {t('courses.creation.levels.form.inputs.successmake')}
                </label>
                <Input
                  className={`flex items-center gap-2 p-3 w-full bg-white rounded-lg border text-right transition-all duration-200 font-['IBM_Plex_Sans_Arabic'] ${
                    field.state.meta.errors.length > 0
                      ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-200'
                      : 'border-gray-300 focus:border-teal-600 focus:ring-2 focus:ring-teal-100'
                  }`}
                  value={field.state.value}
                  onChange={(e) => field.handleChange(+e.target.value)}
                  onBlur={field.handleBlur}
                  placeholder={t(
                    'courses.creation.levels.form.placeholders.passingMark',
                  )}
                  type="number"
                  min="1"
                  max="100"
                />
                {field.state.meta.errors.length > 0 && (
                  <span className="text-red-500 text-xs text-right mt-1 font-['IBM_Plex_Sans_Arabic']">
                    {field.state.meta.errors[0]}
                  </span>
                )}
              </div>
            )}
          />
        </div>

        {/* Save/Cancel Buttons */}
        <div className="flex items-center gap-3">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onCancel}
            className="text-red-600 border-red-300 hover:bg-red-50 hover:border-red-400 transition-all duration-200 font-['IBM_Plex_Sans_Arabic'] px-4 py-2"
          >
            {t('courses.creation.levels.form.buttons.cancel')}
          </Button>
          <form.Subscribe
            selector={(state) => [state.canSubmit, state.isSubmitting]}
            children={([canSubmit, isSubmitting]) => (
              <Button
                type="submit"
                size="sm"
                className="bg-teal-700 text-white hover:bg-teal-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-['IBM_Plex_Sans_Arabic'] px-4 py-2 shadow-md"
                disabled={!canSubmit || isSubmitting}
              >
                {isSubmitting
                  ? t('courses.creation.levels.form.buttons.saving')
                  : isNew
                    ? t('courses.creation.levels.form.buttons.addLevel')
                    : t('courses.creation.levels.form.buttons.saveChanges')}
              </Button>
            )}
          />
        </div>
      </form>
    </Card>
  )
}
