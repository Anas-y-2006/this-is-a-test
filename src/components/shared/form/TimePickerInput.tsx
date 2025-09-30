import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { cn } from '@/lib/utils'

interface TimePickerInputProps {
  value?: string // "HH:MM" format
  onChange: (time: string) => void
  placeholder?: string
  disabled?: boolean
  className?: string
  label?: string
  error?: string
}

const generateHours = () => {
  return Array.from({ length: 12 }, (_, i) => {
    const hour = i === 0 ? 12 : i
    return { value: hour.toString(), label: hour.toString() }
  })
}

const generateMinutes = () => {
  return Array.from({ length: 60 }, (_, i) => {
    const minute = i.toString().padStart(2, '0')
    return { value: minute, label: minute }
  })
}

const validateTimeFormat = (time: string): boolean => {
  const timeRegex = /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/
  return timeRegex.test(time)
}

const convertTo24Hour = (
  hour: string,
  minute: string,
  period: string,
): string => {
  let hour24 = parseInt(hour)
  if (period === 'PM' && hour24 !== 12) {
    hour24 += 12
  } else if (period === 'AM' && hour24 === 12) {
    hour24 = 0
  }
  return `${hour24.toString().padStart(2, '0')}:${minute.padStart(2, '0')}`
}

const convertTo12Hour = (
  time24: string,
): { hour: string; minute: string; period: string } => {
  const [hourStr, minuteStr] = time24.split(':')
  const hour24 = parseInt(hourStr)
  const minute = minuteStr

  let hour12 = hour24
  let period = 'AM'

  if (hour24 === 0) {
    hour12 = 12
  } else if (hour24 === 12) {
    period = 'PM'
  } else if (hour24 > 12) {
    hour12 = hour24 - 12
    period = 'PM'
  }

  return { hour: hour12.toString(), minute, period }
}

const formatTime = (time: string): string => {
  if (!time) return ''

  // Remove any non-digit or colon characters and Arabic AM/PM indicators
  const cleaned = time.replace(/[^\d:]/g, '')

  // Split by colon
  const parts = cleaned.split(':')
  if (parts.length !== 2) return time

  // Ensure proper formatting
  const hours = Math.min(23, Math.max(0, parseInt(parts[0]) || 0))
  const minutes = Math.min(59, Math.max(0, parseInt(parts[1]) || 0))

  return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`
}

const formatDisplayTime = (
  time24: string,
  isArabic: boolean = true,
): string => {
  if (!time24 || !validateTimeFormat(time24)) return ''

  const { hour, minute, period } = convertTo12Hour(time24)
  const amPmText = isArabic ? (period === 'AM' ? 'ص' : 'م') : period

  return `${hour}:${minute} ${amPmText}`
}

export function TimePickerInput({
  value = '',
  onChange,
  placeholder = '12:00 ص',
  disabled = false,
  className,
  label,
  error,
}: TimePickerInputProps) {
  const { i18n } = useTranslation()
  const isRtl = i18n.language === 'ar'
  const [open, setOpen] = useState(false)
  const [inputValue, setInputValue] = useState(value)
  const [selectedHour, setSelectedHour] = useState('')
  const [selectedMinute, setSelectedMinute] = useState('00')
  const [selectedPeriod, setSelectedPeriod] = useState('AM')

  const hours = generateHours()
  const minutes = generateMinutes()

  // Update internal state when value prop changes
  useEffect(() => {
    const displayValue = value ? formatDisplayTime(value, isRtl) : value
    setInputValue(displayValue)
    if (value && validateTimeFormat(value)) {
      const { hour, minute, period } = convertTo12Hour(value)
      setSelectedHour(hour)
      setSelectedMinute(minute)
      setSelectedPeriod(period)
    }
  }, [value, isRtl])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let newValue = e.target.value

    // Auto-format as user types
    if (newValue.length === 2 && !newValue.includes(':')) {
      newValue = newValue + ':'
    }

    setInputValue(newValue)
  }

  const handleInputBlur = () => {
    const formatted = formatTime(inputValue)
    if (validateTimeFormat(formatted)) {
      const displayValue = formatDisplayTime(formatted, isRtl)
      setInputValue(displayValue)
      onChange(formatted)
    } else if (
      inputValue !== (value ? formatDisplayTime(value, isRtl) : value)
    ) {
      // Reset to previous valid value if invalid
      const displayValue = value ? formatDisplayTime(value, isRtl) : value
      setInputValue(displayValue)
    }
  }

  const handleTimeSelect = () => {
    if (selectedHour && selectedMinute) {
      const newTime = convertTo24Hour(
        selectedHour,
        selectedMinute,
        selectedPeriod,
      )
      const displayValue = formatDisplayTime(newTime, isRtl)
      setInputValue(displayValue)
      onChange(newTime)
      setOpen(false)
    }
  }

  const handleHourChange = (hour: string) => {
    setSelectedHour(hour)
    // Auto-apply when both hour and minute are selected
    if (selectedMinute) {
      const newTime = convertTo24Hour(hour, selectedMinute, selectedPeriod)
      const displayValue = formatDisplayTime(newTime, isRtl)
      setInputValue(displayValue)
      onChange(newTime)
    }
  }

  const handleMinuteChange = (minute: string) => {
    setSelectedMinute(minute)
    // Auto-apply when both hour and minute are selected
    if (selectedHour) {
      const newTime = convertTo24Hour(selectedHour, minute, selectedPeriod)
      const displayValue = formatDisplayTime(newTime, isRtl)
      setInputValue(displayValue)
      onChange(newTime)
    }
  }

  const handlePeriodChange = (period: string) => {
    setSelectedPeriod(period)
    // Auto-apply when both hour and minute are selected
    if (selectedHour && selectedMinute) {
      const newTime = convertTo24Hour(selectedHour, selectedMinute, period)
      const displayValue = formatDisplayTime(newTime, isRtl)
      setInputValue(displayValue)
      onChange(newTime)
    }
  }

  return (
    <div className={cn('flex flex-col gap-1 mb-2', className)}>
      {label && (
        <label className="text-[12px] font-medium text-neutral-700">
          {label}
        </label>
      )}

      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <div className="relative">
            <Input
              value={inputValue}
              onChange={handleInputChange}
              onBlur={handleInputBlur}
              placeholder={placeholder}
              disabled={disabled}
              className={cn(
                'bg-white border border-[#ebebeb] rounded-[8px] shadow-[0px_1px_2px_0px_rgba(10,13,20,0.03)]',
                'text-[14px] font-normal text-neutral-900 tracking-[-0.084px]',
                'px-3 py-2 min-w-[130px]', // Min width for AM/PM display
                error && 'border-red-500',
                disabled && 'opacity-50 cursor-not-allowed',
              )}
              // dir={isRtl ? 'rtl' : 'ltr'}
            />
            <Button
              type="button"
              variant="ghost"
              size="sm"
              disabled={disabled}
              onClick={() => setOpen(true)}
              className={cn(
                'absolute top-1/2 -translate-y-1/2 p-0',
                'hover:bg-transparent',
                isRtl ? 'left-1' : 'right-1',
              )}
            >
              <Clock className=" text-muted-foreground" />
            </Button>
          </div>
        </PopoverTrigger>

        <PopoverContent className="w-64 p-4" align={isRtl ? 'end' : 'start'}>
          <div className="space-y-4">
            <div className="text-sm font-medium text-center">
              {label || 'اختر الوقت'}
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="space-y-2">
                <label className="text-xs font-medium text-muted-foreground">
                  دقيقة
                </label>
                <Select
                  value={selectedMinute}
                  onValueChange={handleMinuteChange}
                  dir={isRtl ? 'rtl' : 'ltr'}
                >
                  <SelectTrigger className="h-9">
                    <SelectValue placeholder="00" />
                  </SelectTrigger>
                  <SelectContent className="max-h-60">
                    {minutes.map((minute) => (
                      <SelectItem key={minute.value} value={minute.value}>
                        {minute.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-medium text-muted-foreground">
                  ساعة
                </label>
                <Select
                  value={selectedHour}
                  onValueChange={handleHourChange}
                  dir={isRtl ? 'rtl' : 'ltr'}
                >
                  <SelectTrigger className="h-9">
                    <SelectValue placeholder="12" />
                  </SelectTrigger>
                  <SelectContent className="max-h-60">
                    {hours.map((hour) => (
                      <SelectItem key={hour.value} value={hour.value}>
                        {hour.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-medium text-muted-foreground">
                  ص/م
                </label>
                <Select
                  value={selectedPeriod}
                  onValueChange={handlePeriodChange}
                  dir={isRtl ? 'rtl' : 'ltr'}
                >
                  <SelectTrigger className="h-9">
                    <SelectValue placeholder="AM" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="AM">ص</SelectItem>
                    <SelectItem value="PM">م</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {selectedHour && selectedMinute && (
              <div className="text-center p-2 bg-muted rounded text-sm">
                الوقت المحدد: {selectedHour}:{selectedMinute}{' '}
                {selectedPeriod === 'AM' ? 'ص' : 'م'}
              </div>
            )}

            <div className="flex gap-2 justify-end">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setOpen(false)}
              >
                إلغاء
              </Button>
              <Button
                size="sm"
                onClick={handleTimeSelect}
                disabled={!selectedHour}
                className="bg-[#005e75] hover:bg-[#004a5c]"
              >
                تطبيق
              </Button>
            </div>
          </div>
        </PopoverContent>
      </Popover>

      {error && <span className="text-xs text-red-500">{error}</span>}
    </div>
  )
}
