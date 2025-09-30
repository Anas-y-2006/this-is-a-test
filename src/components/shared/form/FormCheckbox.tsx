import { Checkbox } from '@/components/ui/checkbox'
import { cn } from '@/lib/utils'

interface FormCheckboxProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string
}

export const FormCheckbox = ({
  label,
  checked,
  id,
  ...props
}: FormCheckboxProps) => {
  const inputId = id || `checkbox-${label.replace(/\s+/g, '-')}`

  return (
    <div className="flex items-center gap-2">
      <Checkbox
        id={inputId}
        checked={checked}
        type="button"
        className={cn(
          'data-[state=checked]:bg-[#005E75] data-[state=checked]:border-[#005E75]',
          'data-[state=unchecked]:border-[#5C5C5C]',
        )}
      />
      <label
        htmlFor={inputId}
        className={cn(
          'cursor-pointer text-sm',
          checked ? 'text-[#005E75]' : 'text-[#5C5C5C]',
        )}
      >
        {label}
      </label>
    </div>
  )
}
