import { useEffect, useMemo, useRef } from 'react'
import { classCreationStep2Schema } from '../../schemas'
import type { StepComponentProps } from '@/components/shared/stepper/types/type'
import type { ClassCreationData, DaySchedule } from '../../types'
import {
  FormDatePicker,
  FormInput,
  FormRadioGroup,
  SchedulePicker,
} from '@/components/shared/form'
import { cn } from '@/lib/utils'
import { useTranslation } from 'react-i18next'
import { Separator } from '@/components/ui'

export function ClassSettingsStep({
  data,
  onDataChange,
  onValidationChange,
}: StepComponentProps<ClassCreationData>) {
  const lastValidationResult = useRef<boolean | undefined>(undefined)
  const { t, i18n } = useTranslation()
  const isRtl = i18n.language === 'ar'

  // Form options
  const genderOptions = [
    { value: 'male', label: t('classes.fields.allowedGender.options.male') },
    {
      value: 'female',
      label: t('classes.fields.allowedGender.options.female'),
    },
    { value: 'both', label: t('classes.fields.allowedGender.options.both') },
  ]

  const learningMethodOptions = [
    {
      value: 'in_person',
      label: t('classes.fields.learningMethod.options.in_person'),
    },
    {
      value: 'online',
      label: t('classes.fields.learningMethod.options.online'),
    },
  ]

  const step2Data = useMemo(
    () => ({
      allowedGender: data.allowedGender,
      maxStudents: data.maxStudents,
      learningMethod: data.learningMethod,
      ageRestrictionFrom: data.ageRestrictionFrom,
      ageRestrictionTo: data.ageRestrictionTo,
      registrationStartDate: data.registrationStartDate,
      registrationEndDate: data.registrationEndDate,
      whatsAppGroupLink: data.whatsAppGroupLink,
      schedule: data.schedule,
    }),
    [data],
  )

  useEffect(() => {
    const result = classCreationStep2Schema.safeParse(step2Data)

    if (lastValidationResult.current !== result.success) {
      lastValidationResult.current = result.success
      onValidationChange(result.success)
    }
  }, [step2Data])

  const handleInputChange = (field: keyof ClassCreationData, value: any) => {
    onDataChange({ [field]: value })
  }

  const handleScheduleChange = (schedule: Array<DaySchedule>) => {
    onDataChange({ schedule })
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Basic Settings */}
      <div className="flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-4">
          <FormInput
            label={t('classes.fields.maxStudents.label')}
            type="number"
            value={data.maxStudents.toString() || ''}
            onChange={(e) =>
              handleInputChange('maxStudents', parseInt(e.target.value) || 0)
            }
            placeholder={t('classes.fields.maxStudents.placeholder')}
            required
          />

          <FormRadioGroup
            label={t('classes.fields.allowedGender.label')}
            value={data.allowedGender}
            onValueChange={(value) =>
              handleInputChange('allowedGender', value as any)
            }
            options={genderOptions}
            required
            isRtl={isRtl}
          />
        </div>

        <div className="flex gap-4">
          <div className="w-[256px]">
            <FormInput
              label={t('classes.fields.ageFrom.label')}
              type="number"
              value={data.ageRestrictionFrom?.toString() || ''}
              onChange={(e) =>
                handleInputChange(
                  'ageRestrictionFrom',
                  parseInt(e.target.value) || undefined,
                )
              }
              placeholder={t('classes.fields.ageFrom.placeholder')}
            />
          </div>
          <div className="w-[256px]">
            <FormInput
              label={t('classes.fields.ageTo.label')}
              type="number"
              value={data.ageRestrictionTo?.toString() || ''}
              onChange={(e) =>
                handleInputChange(
                  'ageRestrictionTo',
                  parseInt(e.target.value) || undefined,
                )
              }
              placeholder={t('classes.fields.ageTo.placeholder')}
            />
          </div>
          <div className="w-[536px]">
            <FormRadioGroup
              label={t('classes.fields.learningMethod.label')}
              value={data.learningMethod}
              onValueChange={(value) =>
                handleInputChange('learningMethod', value)
              }
              options={learningMethodOptions}
              required
              isRtl={isRtl}
            />
          </div>
        </div>

        <div className="flex gap-4">
          <div className="flex-1">
            <FormDatePicker
              label={t('classes.fields.registrationStartDate.label')}
              value={data.registrationStartDate}
              onChange={(date) =>
                handleInputChange('registrationStartDate', date)
              }
              placeholder={t(
                'classes.fields.registrationStartDate.placeholder',
              )}
            />
          </div>

          <div className="flex-1">
            <FormDatePicker
              label={t('classes.fields.registrationEndDate.label')}
              value={data.registrationEndDate}
              onChange={(date) =>
                handleInputChange('registrationEndDate', date)
              }
              placeholder={t('classes.fields.registrationEndDate.placeholder')}
            />
          </div>
        </div>

        <div className="w-[536px]">
          <FormInput
            label={t('classes.fields.whatsAppGroupLink.label')}
            value={data.whatsAppGroupLink}
            onChange={(e) =>
              handleInputChange('whatsAppGroupLink', e.target.value)
            }
            placeholder={t('classes.fields.whatsAppGroupLink.placeholder')}
          />
        </div>
      </div>

      <Separator />

      {/* Schedule Section */}
      <div className="flex flex-col gap-4 w-full">
        <h3
          className={cn(
            'text-[16px] font-medium text-[#5c5c5c] leading-[24px] tracking-[-0.176px]',
          )}
        >
          {t('classes.sections.schedule.title')}
        </h3>

        <SchedulePicker
          className=""
          value={data.schedule}
          onChange={handleScheduleChange}
        />
      </div>
    </div>
  )
}
