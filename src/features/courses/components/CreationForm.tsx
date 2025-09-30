import React from 'react'
import { useTranslation } from 'react-i18next'
import { Input } from '../../../components/ui/input'
import { Textarea } from '../../../components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../../components/ui/select'

interface CourseCreationFormProps {
  formData?: {
    courseName?: string
    category?: string
    successMark?: string
    weeklyMeetings?: string
    description?: string
  }
  onFormChange?: (field: string, value: string) => void
}

export const CourseCreationForm: React.FC<CourseCreationFormProps> = ({
  formData = {},
  onFormChange,
}) => {
  const { t } = useTranslation()
  const handleInputChange =
    (field: string) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      onFormChange?.(field, e.target.value)
    }

  const handleSelectChange = (field: string) => (value: string) => {
    onFormChange?.(field, value)
  }

  return (
    <>
      <div className="flex  gap-6 relative self-stretch w-full">
        <div className="flex flex-col gap-2.5 relative flex-1 grow">
          <label className="relative w-fit mt-[-1.00px] text-gray-600 text-[15px] text-left tracking-[0] leading-[22px] whitespace-nowrap ">
            {t('courses.creation.form.category.label')}
          </label>

          <Select
            dir="rtl"
            value={formData.category}
            onValueChange={handleSelectChange('category')}
          >
            <SelectTrigger className="flex items-center justify-between p-2.5 relative self-stretch w-full bg-white rounded-lg border border-solid border-gray-300">
              <SelectValue
                placeholder={t('courses.creation.form.category.placeholder')}
                className="text-gray-400 text-[15px] leading-[22px]"
              />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="option1">
                {t('courses.creation.form.category.option1')}
              </SelectItem>
              <SelectItem value="option2">
                {t('courses.creation.form.category.option2')}
              </SelectItem>
              <SelectItem value="option3">
                {t('courses.creation.form.category.option3')}
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col gap-2.5 relative flex-1 grow">
          <label className="relative w-fit mt-[-1.00px] text-gray-600 text-[15px] text-left tracking-[0] leading-[22px] whitespace-nowrap ">
            {t('courses.creation.form.courseName.label')}
          </label>

          <Input
            dir="rtl"
            className="flex items-center gap-2.5 p-2.5 relative self-stretch w-full bg-white rounded-lg border border-solid border-gray-300"
            placeholder={t('courses.creation.form.courseName.placeholder')}
            value={formData.courseName || ''}
            onChange={handleInputChange('courseName')}
          />
        </div>
      </div>

      {/* Second row - Success mark and Weekly meetings */}
      <div className="flex  gap-6 relative self-stretch w-full">
        <div className="flex  gap-6 relative flex-1 grow">
          <div className="flex flex-col gap-2.5 relative flex-1 grow">
            <label className="relative w-fit mt-[-1.00px] text-gray-600 text-[15px] text-left tracking-[0] leading-[22px] whitespace-nowrap ">
              {t('courses.creation.form.successMark.label')}
            </label>

            <Input
              dir="rtl"
              className="flex items-center gap-2.5 p-2.5 relative self-stretch w-full bg-white rounded-lg border border-solid border-gray-300"
              placeholder={t('courses.creation.form.successMark.placeholder')}
              value={formData.successMark || ''}
              onChange={handleInputChange('successMark')}
            />
          </div>
        </div>

        <div className="flex  gap-6 relative flex-1 grow">
          <div className="flex flex-col gap-2.5 relative flex-1 grow">
            <label className="relative w-fit mt-[-1.00px] text-gray-600 text-[15px] text-left tracking-[0] leading-[22px] whitespace-nowrap ">
              {t('courses.creation.form.weeklyMeetings.label')}
            </label>

            <Input
              dir="rtl"
              className="flex items-center gap-2.5 p-2.5 relative self-stretch w-full bg-white rounded-lg border border-solid border-gray-300"
              placeholder={t(
                'courses.creation.form.weeklyMeetings.placeholder',
              )}
              value={formData.weeklyMeetings || ''}
              onChange={handleInputChange('weeklyMeetings')}
            />
          </div>
        </div>
      </div>

      {/* Course description */}
      <div className="flex  gap-6 relative self-stretch w-full">
        <div className="flex flex-col  gap-2 relative flex-1 grow">
          <label className="self-stretch mt-[-1.00px] text-gray-600 text-[15px] leading-[22px] relative tracking-[0] ">
            {t('courses.creation.form.description.label')}
          </label>

          <Textarea
            dir="rtl"
            className="flex min-w-60 min-h-20  gap-2.5 p-2.5 relative self-stretch w-full bg-white rounded-lg border border-solid border-gray-300"
            placeholder={t('courses.creation.form.description.placeholder')}
            value={formData.description || ''}
            onChange={handleInputChange('description')}
          />
        </div>
      </div>
    </>
  )
}
