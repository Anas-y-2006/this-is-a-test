import React from 'react'
import { useTranslation } from 'react-i18next'
import { Calendar as CalendarIcon } from 'lucide-react'
import { format } from 'date-fns'
import { FormField } from './FormField'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { cn } from '@/lib/utils'

interface FormDatePickerProps {
  label?: string
  value?: Date
  onChange?: (date: Date | undefined) => void
  placeholder?: string
  required?: boolean
  error?: string
  className?: string
  disabled?: boolean
}

export function FormDatePicker({
  label,
  value,
  onChange,
  placeholder = 'يوم / شهر / سنة',
  required = false,
  error,
  className,
  disabled = false,
}: FormDatePickerProps) {
  const { i18n } = useTranslation()
  const isRtl = i18n.language === 'ar'

  return (
    <FormField
      label={label}
      required={required}
      error={error}
      className={className}
    >
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            disabled={disabled}
            className={cn(
              'w-full h-10 bg-white border border-[#ebebeb] rounded-[8px] shadow-[0px_1px_2px_0px_rgba(10,13,20,0.03)]',
              'text-[14px] font-normal text-neutral-900 leading-[20px] tracking-[-0.084px]',
              'justify-start hover:bg-white',
              isRtl ? 'text-right' : 'text-left',
              error && 'border-red-500',
              !value && 'text-muted-foreground',
            )}
          >
            <CalendarIcon className={cn('h-5 w-5', isRtl ? 'ml-2' : 'mr-2')} />
            {value ? format(value, 'yyyy/MM/dd') : <span>{placeholder}</span>}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align={isRtl ? 'end' : 'start'}>
          <Calendar
            mode="single"
            selected={value}
            onSelect={onChange}
            dir={isRtl ? 'rtl' : 'ltr'}
          />
        </PopoverContent>
      </Popover>
    </FormField>
  )
}
