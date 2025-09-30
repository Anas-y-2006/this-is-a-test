import { useTranslation } from 'react-i18next'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'

interface FormSwitchProps {
  label?: string
  checked?: boolean
  onCheckedChange?: (checked: boolean) => void
  disabled?: boolean
  className?: string
}

export function FormSwitch({
  label,
  checked = false,
  onCheckedChange,
  disabled = false,
  className,
}: FormSwitchProps) {
  const { i18n } = useTranslation()
  const isRtl = i18n.language === 'ar'

  return (
    <div
      className={cn(
        'flex items-center gap-2',
        isRtl ? 'flex-row-reverse' : 'flex-row',
        className,
      )}
    >
      {label && (
        <Label
          className={cn(
            'text-[14px] font-medium text-neutral-900 leading-[20px] tracking-[-0.084px] whitespace-nowrap',
          )}
        >
          {label}
        </Label>
      )}
      <Switch
        checked={checked}
        onCheckedChange={onCheckedChange}
        disabled={disabled}
        className="data-[state=checked]:bg-[#005e75] data-[state=unchecked]:bg-[#ebebeb] "
      />
    </div>
  )
}
