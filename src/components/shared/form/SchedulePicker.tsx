import React from 'react'
import { useTranslation } from 'react-i18next'
import { FormSwitch } from './FormSwitch'
import { TimePickerInput } from './TimePickerInput'
import { cn } from '@/lib/utils'
import { ArrowRight } from '@/components/icons'

interface TimeSlot {
  startTime: string
  endTime: string
}

interface DaySchedule {
  day: string
  enabled: boolean
  timeSlot?: TimeSlot
}

interface SchedulePickerProps {
  value: Array<DaySchedule>
  onChange: (schedule: Array<DaySchedule>) => void
  className?: string
}

const DAYS_OF_WEEK = [
  { key: 'saturday', arName: 'السبت' },
  { key: 'sunday', arName: 'الأحد' },
  { key: 'monday', arName: 'الاثنين' },
  { key: 'tuesday', arName: 'الثلاثاء' },
  { key: 'wednesday', arName: 'الأربعاء' },
  { key: 'thursday', arName: 'الخميس' },
  { key: 'friday', arName: 'الجمعة' },
]

export function SchedulePicker({
  value,
  onChange,
  className,
}: SchedulePickerProps) {
  const { i18n } = useTranslation()
  const isRtl = i18n.language === 'ar'

  const handleDayToggle = (dayKey: string, enabled: boolean) => {
    const updatedSchedule = value.map((day) =>
      day.day === dayKey
        ? { ...day, enabled, timeSlot: enabled ? day.timeSlot : undefined }
        : day,
    )
    onChange(updatedSchedule)
  }

  const handleTimeSlotChange = (dayKey: string, timeSlot: TimeSlot) => {
    const updatedSchedule = value.map((day) =>
      day.day === dayKey ? { ...day, timeSlot } : day,
    )
    onChange(updatedSchedule)
  }

  const handleStartTimeChange = (dayKey: string, startTime: string) => {
    const daySchedule = value.find((d) => d.day === dayKey)
    if (daySchedule) {
      const endTime = daySchedule.timeSlot?.endTime || '00:00'
      handleTimeSlotChange(dayKey, { startTime, endTime })
    }
  }

  const handleEndTimeChange = (dayKey: string, endTime: string) => {
    const daySchedule = value.find((d) => d.day === dayKey)
    if (daySchedule) {
      const startTime = daySchedule.timeSlot?.startTime || '00:00'
      handleTimeSlotChange(dayKey, { startTime, endTime })
    }
  }

  const validateTimeRange = (
    startTime: string,
    endTime: string,
  ): string | null => {
    if (!startTime || !endTime) return null

    const [startHour, startMin] = startTime.split(':').map(Number)
    const [endHour, endMin] = endTime.split(':').map(Number)

    const startMinutes = startHour * 60 + startMin
    const endMinutes = endHour * 60 + endMin

    if (endMinutes <= startMinutes) {
      return 'وقت الانتهاء يجب أن يكون بعد وقت البداية'
    }

    if (endMinutes - startMinutes < 30) {
      return 'يجب أن تكون المدة 30 دقيقة على الأقل'
    }

    return null
  }

  return (
    <div className={cn('flex flex-col gap-6', className)}>
      {DAYS_OF_WEEK.map((dayInfo) => {
        const daySchedule = value.find((d) => d.day === dayInfo.key)
        const isEnabled = daySchedule?.enabled || false
        const timeSlot = daySchedule?.timeSlot
        const timeError = timeSlot
          ? validateTimeRange(timeSlot.startTime, timeSlot.endTime)
          : null

        return (
          <div
            key={dayInfo.key}
            className="flex flex-col gap-2 w-full justify-center"
          >
            <div className={cn('flex items-center')}>
              <div className={cn('flex items-center gap-4 min-w-[120px]')}>
                <FormSwitch
                  checked={isEnabled}
                  onCheckedChange={(checked) => {
                    if (checked && !timeSlot) {
                      handleTimeSlotChange(dayInfo.key, {
                        startTime: '09:00',
                        endTime: '11:00',
                      })
                    }
                    handleDayToggle(dayInfo.key, checked)
                  }}
                />
                <span
                  className={cn(
                    'text-[14px] font-medium leading-[20px] tracking-[-0.084px]',
                    isEnabled ? 'text-neutral-900' : 'text-[#5c5c5c]',
                  )}
                >
                  {dayInfo.arName}
                </span>
              </div>

              {/* Time Pickers */}
              {isEnabled && (
                <div className={cn('gap-2 grid grid-cols-2 w-full')}>
                  <div className="flex gap-4 w-2/3 justify-between items-center h-[10px] ">
                    <TimePickerInput
                      value={timeSlot?.startTime || ''}
                      onChange={(time) =>
                        handleStartTimeChange(dayInfo.key, time)
                      }
                      className="w-[120px]"
                    />

                    <ArrowRight
                      className={cn(
                        isRtl && 'rotate-180',
                        'h-8 -translate-y-1',
                      )}
                    />

                    <TimePickerInput
                      value={timeSlot?.endTime || ''}
                      onChange={(time) =>
                        handleEndTimeChange(dayInfo.key, time)
                      }
                      className="w-[120px]"
                    />

                    {timeError && (
                      <div className="text-xs  text-red-500 mt-2 flex-shrink-0">
                        {timeError}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}
