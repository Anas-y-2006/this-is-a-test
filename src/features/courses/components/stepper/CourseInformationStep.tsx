import React, { useCallback, useEffect } from 'react'
import { useForm } from '@tanstack/react-form'
import { useTranslation } from 'react-i18next'

import type { StepComponentProps } from '@/components/shared/stepper/types/type'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useCategories } from '../../api'
import {
  categoryIdSchema,
  classesPerWeekSchema,
  courseInformationStepSchema,
  courseNameSchema,
  descriptionSchema,
  successMarkSchema,
} from '../../schemas'
import type { CourseData } from '../../types/course'
import { CourseImageUpload } from '../CourseImageUpload'

export const CourseInformationStep: React.FC<
  StepComponentProps<CourseData>
> = ({ data, onDataChange, onValidationChange, isActive }) => {
  const { t, i18n } = useTranslation()
  const isRtl = i18n.language === 'ar'

  // Fetch categories for dropdown
  const { data: categories, isLoading: isLoadingCategories } = useCategories({
    enabled: true,
  })

  const form = useForm({
    defaultValues: data.courseInfo,
    validators: {
      onChange: ({ value }) => {
        try {
          courseInformationStepSchema.parse(value)
          return undefined
        } catch (error) {
          return error
        }
      },
    },
  })

  const handleDataChange = useCallback(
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

  const handleValidationChange = useCallback(
    (isValid: boolean) => {
      onValidationChange(isValid)
    },
    [onValidationChange],
  )

  useEffect(() => {
    const subscription = form.store.subscribe(() => {
      const state = form.store.state
      const isValid = courseInformationStepSchema.safeParse(state.values).success

      const hasChanged =
        JSON.stringify(state.values) !== JSON.stringify(data.courseInfo)

      if (hasChanged) {
        handleDataChange(state.values)
      }

      handleValidationChange(isValid)
    })

    return () => subscription()
  }, [form.store, handleDataChange, handleValidationChange])

  const handleImageChange = useCallback(
    (imageData: { file?: File | null; preview?: string; url?: string }) => {
      onDataChange({
        courseInfo: {
          ...data.courseInfo,
          uploadedImageFile: imageData.file || null,
          uploadedImagePreview: imageData.preview,
          backgroundImageURL: imageData.url,
        },
      })
    },
    [onDataChange, data.courseInfo],
  )

  const containerClasses = `transition-all duration-300 space-y-6 ${
    isActive
      ? 'opacity-100 transform translate-x-0'
      : 'opacity-50 transform translate-x-4'
  }`

  return (
    <div className={containerClasses}>
      {/* Course Name and Category Row */}
      <div className="flex w-full justify-between gap-4">
        <form.Field
          name="categoryId"
          validators={{
            onChange: ({ value }) => {
              const result = categoryIdSchema.safeParse(Number(value))
              return result.success
                ? undefined
                : result.error.errors[0]?.message
            },
          }}
          children={(field) => (
            <div className="w-full">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t('courses.creation.form.category.label', 'الفئة')}
              </label>
              <Select
                value={field.state.value ? field.state.value.toString() : ''}
                onValueChange={(value) => field.handleChange(Number(value))}
                dir={isRtl ? 'rtl' : 'ltr'}
                disabled={isLoadingCategories}
              >
                <SelectTrigger className="w-full">
                  <SelectValue
                    placeholder={
                      isLoadingCategories
                        ? t('common.loading', 'جاري التحميل...')
                        : t('courses.creation.form.category.placeholder', 'اختر الفئة')
                    }
                  />
                </SelectTrigger>
                <SelectContent dir={isRtl ? 'rtl' : 'ltr'}>
                  {categories?.map((category) => (
                    <SelectItem
                      key={category.categoryId}
                      value={category.categoryId.toString()}
                    >
                      {category.categoryName}
                    </SelectItem>
                  ))}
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

        <form.Field
          name="courseName"
          validators={{
            onChange: ({ value }) => {
              const result = courseNameSchema.safeParse(value)
              return result.success
                ? undefined
                : result.error.errors[0]?.message
            },
          }}
          children={(field) => (
            <div className="w-full">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t('courses.creation.form.courseName.label', 'اسم الدورة')}
              </label>
              <input
                type="text"
                value={field.state.value || ''}
                onChange={(e) => field.handleChange(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder={t('courses.creation.form.courseName.placeholder', 'اسم الدورة')}
                dir={isRtl ? 'rtl' : 'ltr'}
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

      {/* Success Mark and Classes Per Week Row */}
      <div className="flex w-full justify-between gap-4">
        <form.Field
          name="defaultSuccessMark"
          validators={{
            onChange: ({ value }) => {
              const result = successMarkSchema.safeParse(Number(value))
              return result.success
                ? undefined
                : result.error.errors[0]?.message
            },
          }}
          children={(field) => (
            <div className="w-full">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t('courses.creation.form.successMark.label', 'علامة النجاح (%)')}
              </label>
              <input
                type="number"
                min="0"
                max="100"
                value={field.state.value || ''}
                onChange={(e) => field.handleChange(Number(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder={t('courses.creation.form.successMark.placeholder', '60')}
                dir={isRtl ? 'rtl' : 'ltr'}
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
          name="classesPerWeek"
          validators={{
            onChange: ({ value }) => {
              const result = classesPerWeekSchema.safeParse(Number(value))
              return result.success
                ? undefined
                : result.error.errors[0]?.message
            },
          }}
          children={(field) => (
            <div className="w-full">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t('courses.creation.form.weeklyMeetings.label', 'عدد اللقائات في الأسبوع')}
              </label>
              <input
                type="number"
                min="1"
                max="7"
                value={field.state.value || ''}
                onChange={(e) => field.handleChange(Number(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder={t('courses.creation.form.weeklyMeetings.placeholder', '1')}
                dir={isRtl ? 'rtl' : 'ltr'}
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

      {/* Separator */}
      <div className="bg-[#ebebeb] h-px w-full" />

      {/* Description */}
      <form.Field
        name="description"
        validators={{
          onChange: ({ value }) => {
            const result = descriptionSchema.safeParse(value)
            return result.success ? undefined : result.error.errors[0]?.message
          },
        }}
        children={(field) => (
          <div className="h-[156px]">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {t('courses.creation.form.description.label', 'شرح عن الدورة')}
            </label>
            <textarea
              value={field.state.value || ''}
              onChange={(e) => field.handleChange(e.target.value)}
              className="w-full h-[128px] px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
              placeholder={t('courses.creation.form.description.placeholder', 'ادخل الشرح')}
              rows={4}
              dir={isRtl ? 'rtl' : 'ltr'}
            />
            {field.state.meta.errors.length > 0 && (
              <p className="text-red-500 text-xs mt-1">
                {field.state.meta.errors[0]}
              </p>
            )}
          </div>
        )}
      />

      {/* Separator */}
      <div className="bg-[#ebebeb] h-px w-full" />

      {/* Image Upload Section */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">
          {t('courses.creation.form.imageUpload.label', 'صورة لدورة')}
        </label>
        <CourseImageUpload
          uploadedImageFile={data.courseInfo.uploadedImageFile}
          uploadedImagePreview={data.courseInfo.uploadedImagePreview}
          backgroundImageURL={data.courseInfo.backgroundImageURL}
          onImageChange={handleImageChange}
        />
      </div>
    </div>
  )
}