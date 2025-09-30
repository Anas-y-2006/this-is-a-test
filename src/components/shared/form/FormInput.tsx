import React from 'react'
import { useTranslation } from 'react-i18next'
import { FormField } from './FormField'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'

interface FormInputProps {
  label?: string
  value?: string
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
  placeholder?: string
  type?: 'text' | 'email' | 'password' | 'number'
  required?: boolean
  error?: string
  className?: string
  disabled?: boolean
}

export function FormInput({
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
  required = false,
  error,
  className,
  disabled = false,
}: FormInputProps) {
  const { i18n } = useTranslation()
  const isRtl = i18n.language === 'ar'

  return (
    <FormField
      label={label}
      required={required}
      error={error}
      className={className}
    >
      <Input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        className={cn(
          'bg-white border border-[#ebebeb] rounded-[8px] shadow-[0px_1px_2px_0px_rgba(10,13,20,0.03)]',
          'text-[14px] font-normal text-neutral-900 leading-[20px] tracking-[-0.084px]',
          'px-3 py-2',
          isRtl ? 'text-right' : 'text-left',
          error && 'border-red-500',
        )}
        dir={isRtl ? 'rtl' : 'ltr'}
      />
    </FormField>
  )
}
