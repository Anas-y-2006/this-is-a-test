import { useTranslation } from 'react-i18next'
import { FormField } from './FormField'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { cn } from '@/lib/utils'

interface SelectOption {
  value: string
  label: string
}

interface FormSelectProps {
  label?: string
  value?: string
  onValueChange?: (value: string) => void
  options: Array<SelectOption>
  placeholder?: string
  required?: boolean
  error?: string
  className?: string
  disabled?: boolean
}

export function FormSelect({
  label,
  value,
  onValueChange,
  options,
  placeholder,
  required = false,
  error,
  className,
  disabled = false,
}: FormSelectProps) {
  const { i18n } = useTranslation()
  const isRtl = i18n.language === 'ar'

  return (
    <FormField
      label={label}
      required={required}
      error={error}
      className={className}
    >
      <Select
        value={value}
        onValueChange={onValueChange}
        disabled={disabled}
        dir={isRtl ? 'rtl' : 'ltr'}
      >
        <SelectTrigger
          className={cn(
            'w-full h-10 bg-white border border-[#ebebeb] rounded-[8px] shadow-[0px_1px_2px_0px_rgba(10,13,20,0.03)]',
            'text-[14px] font-normal text-neutral-900 leading-[20px] tracking-[-0.084px]',
            'px-3 py-2', // Ensure consistent padding
            error && 'border-red-500',
          )}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </FormField>
  )
}
