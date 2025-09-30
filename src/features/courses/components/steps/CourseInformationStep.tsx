import React from 'react'
import { useForm } from '@tanstack/react-form'
import { z } from 'zod'
import { useTranslation } from 'react-i18next'

import type { StepComponentProps } from '@/components/shared/stepper/types/type'
import type { CourseData } from '../../types/course'
import { ImageUploadSection } from '@/components/shared'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

export const CourseInformationStep: React.FC<
  StepComponentProps<CourseData>
> = ({ data, onDataChange, onValidationChange, isActive }) => {
  const { t, i18n } = useTranslation()
  const isRtl = i18n.language === 'ar'

  const createValidationSchemas = () => {
    const courseInfoSchema = z.object({
      courseName: z
        .string()
        .min(2, t('courses.creation.validation.courseName.minLength'))
        .max(100, t('courses.creation.validation.courseName.maxLength')),
      category: z
        .string()
        .min(1, t('courses.creation.validation.category.required')),
      successMark: z
        .string()
        .min(1, t('courses.creation.validation.successMark.required'))
        .refine((val) => {
          const num = parseInt(val)
          return !isNaN(num) && num >= 0 && num <= 100
        }, t('courses.creation.validation.successMark.range')),
      weeklyMeetings: z
        .string()
        .min(1, t('courses.creation.validation.weeklyMeetings.required'))
        .refine((val) => {
          const num = parseInt(val)
          return !isNaN(num) && num >= 1
        }, t('courses.creation.validation.weeklyMeetings.minimum')),
      description: z
        .string()
        .min(10, t('courses.creation.validation.description.minLength'))
        .max(1000, t('courses.creation.validation.description.maxLength')),
    })

    const fieldSchemas = {
      courseName: z
        .string()
        .min(2, t('courses.creation.validation.courseName.minLength')),
      category: z
        .string()
        .min(1, t('courses.creation.validation.category.required')),
      successMark: z
        .string()
        .min(1, t('courses.creation.validation.successMark.required'))
        .refine((val) => {
          const num = parseInt(val)
          return !isNaN(num) && num >= 0 && num <= 100
        }, t('courses.creation.validation.successMark.range')),
      weeklyMeetings: z
        .string()
        .min(1, t('courses.creation.validation.weeklyMeetings.required'))
        .refine((val) => {
          const num = parseInt(val)
          return !isNaN(num) && num >= 1
        }, t('courses.creation.validation.weeklyMeetings.minimum')),
      description: z
        .string()
        .min(10, t('courses.creation.validation.description.minLength')),
    }

    return { courseInfoSchema, fieldSchemas }
  }

  const { courseInfoSchema, fieldSchemas } = createValidationSchemas()

  const form = useForm({
    defaultValues: data.courseInfo,
    validators: {
      onChange: ({ value }) => {
        try {
          courseInfoSchema.parse(value)
          return undefined
        } catch (error) {
          if (error instanceof z.ZodError) {
            return (
              error.errors[0]?.message ||
              t('courses.creation.validation.general.error')
            )
          }
          return t('courses.creation.validation.general.error')
        }
      },
    },
  })

  const handleDataChange = React.useCallback(
    (newValues: any) => {
      onDataChange({
        courseInfo: {
          ...data.courseInfo,
          ...newValues,
        },
      })
    },
    [onDataChange, data.courseInfo],
  )

  const handleValidationChange = React.useCallback(
    (isValid: boolean) => {
      onValidationChange(isValid)
    },
    [onValidationChange],
  )

  React.useEffect(() => {
    const subscription = form.store.subscribe(() => {
      const state = form.store.state
      const isValid = courseInfoSchema.safeParse(state.values).success

      const hasChanged =
        JSON.stringify(state.values) !== JSON.stringify(data.courseInfo)

      if (hasChanged) {
        handleDataChange(state.values)
      }

      handleValidationChange(isValid)
    })

    return () => subscription()
  }, [form.store, handleDataChange, handleValidationChange, courseInfoSchema])

  const handleImageChange = React.useCallback(
    (image: string | null) => {
      onDataChange({
        courseInfo: {
          ...data.courseInfo,
          uploadedImage: image || undefined,
        },
      })
    },
    [onDataChange, data.courseInfo],
  )

  const containerClasses = `transition-all duration-300 space-y-4 ${
    isActive
      ? 'opacity-100 transform translate-x-0'
      : 'opacity-50 transform translate-x-4'
  }`

  return (
    <div className={containerClasses}>
      <div className="flex w-full justify-between gap-8">
        <form.Field
          name="courseName"
          validators={{
            onChange: ({ value }) => {
              const result = fieldSchemas.courseName.safeParse(value)
              return result.success
                ? undefined
                : result.error.errors[0]?.message
            },
          }}
          children={(field) => (
            <div className="w-full">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t('courses.creation.form.courseName.label')}
              </label>
              <input
                type="text"
                value={field.state.value || ''}
                onChange={(e) => field.handleChange(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder={t('courses.creation.form.courseName.placeholder')}
              />
              {field.state.meta.errors.length > 0 && (
                <p className="text-red-500 text-xs mt-1">
                  {field.state.meta.errors[0]}
                </p>
              )}
            </div>
          )}
        />

        <form.Field
          name="category"
          validators={{
            onChange: ({ value }) => {
              const result = fieldSchemas.category.safeParse(value)
              return result.success
                ? undefined
                : result.error.errors[0]?.message
            },
          }}
          children={(field) => (
            <div className="w-full">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t('courses.creation.form.category.label')}
              </label>
              <Select
                value={field.state.value || ''}
                onValueChange={(value) => field.handleChange(value)}
              >
                <SelectTrigger dir={isRtl ? 'rtl' : 'ltr'} className="w-full">
                  <SelectValue
                    placeholder={t(
                      'courses.creation.form.category.placeholder',
                    )}
                  />
                </SelectTrigger>
                <SelectContent dir={isRtl ? 'rtl' : 'ltr'}>
                  <SelectItem value="programming">
                    {t('courses.creation.form.category.options.programming')}
                  </SelectItem>
                  <SelectItem value="design">
                    {t('courses.creation.form.category.options.design')}
                  </SelectItem>
                  <SelectItem value="business">
                    {t('courses.creation.form.category.options.business')}
                  </SelectItem>
                  <SelectItem value="marketing">
                    {t('courses.creation.form.category.options.marketing')}
                  </SelectItem>
                </SelectContent>
              </Select>
              {field.state.meta.errors.length > 0 && (
                <p className="text-red-500 text-xs mt-1">
                  {field.state.meta.errors[0]}
                </p>
              )}
            </div>
          )}
        />
      </div>

      <div className="flex w-full justify-between gap-8">
        <form.Field
          name="weeklyMeetings"
          validators={{
            onChange: ({ value }) => {
              const result = fieldSchemas.weeklyMeetings.safeParse(value)
              return result.success
                ? undefined
                : result.error.errors[0]?.message
            },
          }}
          children={(field) => (
            <div className="w-full">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t('courses.creation.form.weeklyMeetings.label')}
              </label>
              <input
                type="number"
                min="1"
                value={field.state.value || ''}
                onChange={(e) => field.handleChange(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder={t(
                  'courses.creation.form.weeklyMeetings.placeholder',
                )}
              />
              {field.state.meta.errors.length > 0 && (
                <p className="text-red-500 text-xs mt-1">
                  {field.state.meta.errors[0]}
                </p>
              )}
            </div>
          )}
        />

        <form.Field
          name="successMark"
          validators={{
            onChange: ({ value }) => {
              const result = fieldSchemas.successMark.safeParse(value)
              return result.success
                ? undefined
                : result.error.errors[0]?.message
            },
          }}
          children={(field) => (
            <div className="w-full">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t('courses.creation.form.successMark.label')}
              </label>
              <input
                type="number"
                min="0"
                max="100"
                value={field.state.value || ''}
                onChange={(e) => field.handleChange(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder={t('courses.creation.form.successMark.placeholder')}
              />
              {field.state.meta.errors.length > 0 && (
                <p className="text-red-500 text-xs mt-1">
                  {field.state.meta.errors[0]}
                </p>
              )}
            </div>
          )}
        />
      </div>

      <form.Field
        name="description"
        validators={{
          onChange: ({ value }) => {
            const result = fieldSchemas.description.safeParse(value)
            return result.success ? undefined : result.error.errors[0]?.message
          },
        }}
        children={(field) => (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {t('courses.creation.form.description.label')}
            </label>
            <textarea
              value={field.state.value || ''}
              onChange={(e) => field.handleChange(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder={t('courses.creation.form.description.placeholder')}
              rows={4}
            />
            {field.state.meta.errors.length > 0 && (
              <p className="text-red-500 text-xs mt-1">
                {field.state.meta.errors[0]}
              </p>
            )}
          </div>
        )}
      />

      <div className="mt-6">
        <ImageUploadSection
          label={t('courses.creation.form.imageUpload.label')}
          uploadedImage={data.courseInfo.uploadedImage || null}
          onImageChange={handleImageChange}
        />
      </div>
    </div>
  )
}
