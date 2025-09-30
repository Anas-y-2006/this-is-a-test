import React from 'react'
import { useTranslation } from 'react-i18next'
import { FormField } from './FormField'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'

interface FormTextareaProps {
  label?: string
  value?: string
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void
  placeholder?: string
  required?: boolean
  error?: string
  className?: string
  disabled?: boolean
  rows?: number
}

export function FormTextarea({
  label,
  value,
  onChange,
  placeholder,
  required = false,
  error,
  className,
  disabled = false,
  rows = 4,
}: FormTextareaProps) {
  const { i18n } = useTranslation()
  const isRtl = i18n.language === 'ar'

  return (
    <FormField
      label={label}
      required={required}
      error={error}
      className={className}
    >
      <Textarea
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        rows={rows}
        className={cn(
          'min-h-[120px] bg-white border border-[#ebebeb] rounded-[12px] shadow-[0px_1px_2px_0px_rgba(10,13,20,0.03)]',
          'text-[14px] font-normal text-neutral-900 leading-[20px] tracking-[-0.084px]',
          isRtl ? 'text-right' : 'text-left',
          error && 'border-red-500',
        )}
        dir={isRtl ? 'rtl' : 'ltr'}
      />
    </FormField>
  )
}
