import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'

interface Option {
  value: string
  label: string
}

interface FormRadioGroupProps {
  label?: string
  value?: string
  onValueChange?: (value: string) => void
  options: Option[]
  required?: boolean
  disabled?: boolean
  className?: string
  name?: string
  isRtl?: boolean
}

export function FormRadioGroup({
  label,
  value,
  onValueChange,
  options,
  required = false,
  disabled = false,
  className,
  name,
  isRtl,
}: FormRadioGroupProps) {
  return (
    <div className={cn('space-y-2', className)}>
      {label && (
        <Label className="text-sm font-medium">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </Label>
      )}
      <RadioGroup
        value={value}
        onValueChange={onValueChange}
        disabled={disabled}
        name={name}
        dir={isRtl ? 'rtl' : 'ltr'}
        className="flex gap-4 "
      >
        {options.map((option) => (
          <div key={option.value} className="flex items-center space-x-2">
            <RadioGroupItem value={option.value} id={option.value} />
            <Label
              htmlFor={option.value}
              className="text-sm font-normal cursor-pointer"
            >
              {option.label}
            </Label>
          </div>
        ))}
      </RadioGroup>
    </div>
  )
}
