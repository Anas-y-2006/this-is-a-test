import { useState, useRef, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Check, ChevronDown, Search } from 'lucide-react'
import { FormField } from './FormField'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'

interface SelectOption {
  value: string
  label: string
}

interface FormMultiSelectProps {
  label?: string
  values: string[]
  onValuesChange: (values: string[]) => void
  options: Array<SelectOption>
  placeholder?: string
  required?: boolean
  error?: string
  className?: string
  disabled?: boolean
}

export function FormMultiSelect({
  label,
  values = [],
  onValuesChange,
  options,
  placeholder = 'اختر العناصر',
  required = false,
  error,
  className,
  disabled = false,
}: FormMultiSelectProps) {
  const { i18n } = useTranslation()
  const isRtl = i18n.language === 'ar'
  const [open, setOpen] = useState(false)
  const [displayText, setDisplayText] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const triggerRef = useRef<HTMLButtonElement>(null)

  // Get selected option labels
  const selectedOptions = options.filter((option) =>
    values.includes(option.value),
  )

  // Filter options based on search term
  const filteredOptions = options.filter((option) =>
    option.label.toLowerCase().includes(searchTerm.toLowerCase())
  )

  // Calculate display text with overflow handling
  useEffect(() => {
    if (selectedOptions.length === 0) {
      setDisplayText('')
      return
    }

    const selectedLabels = selectedOptions.map((option) => option.label)
    const fullText = selectedLabels.join('، ')

    if (!triggerRef.current) {
      setDisplayText(fullText)
      return
    }

    // Create a temporary element to measure text width
    const tempElement = document.createElement('div')
    tempElement.style.visibility = 'hidden'
    tempElement.style.position = 'absolute'
    tempElement.style.fontSize = '14px'
    tempElement.style.fontFamily = window.getComputedStyle(
      triggerRef.current,
    ).fontFamily
    tempElement.style.whiteSpace = 'nowrap'
    document.body.appendChild(tempElement)

    // Get available width (subtract padding and chevron space)
    const triggerWidth = triggerRef.current.offsetWidth
    const availableWidth = triggerWidth - 60 // Account for padding and chevron

    // Check if full text fits
    tempElement.textContent = fullText
    const fullTextWidth = tempElement.offsetWidth

    if (fullTextWidth <= availableWidth) {
      setDisplayText(fullText)
    } else {
      // Find how many characters fit with "..."
      let truncatedText = ''
      for (let i = 1; i <= fullText.length; i++) {
        const testText = fullText.substring(0, i) + '...'
        tempElement.textContent = testText
        
        if (tempElement.offsetWidth > availableWidth) {
          truncatedText = fullText.substring(0, i - 1) + '...'
          break
        }
        truncatedText = testText
      }
      setDisplayText(truncatedText || fullText)
    }

    document.body.removeChild(tempElement)
  }, [selectedOptions])

  const handleSelect = (optionValue: string) => {
    const newValues = values.includes(optionValue)
      ? values.filter((value) => value !== optionValue)
      : [...values, optionValue]
    
    onValuesChange(newValues)
  }

  const handleClearAll = () => {
    onValuesChange([])
  }

  const handleSelectAll = () => {
    onValuesChange(options.map((option) => option.value))
  }

  return (
    <FormField
      label={label}
      required={required}
      error={error}
      className={className}
    >
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            ref={triggerRef}
            variant="outline"
            role="combobox"
            aria-expanded={open}
            disabled={disabled}
            className={cn(
              'w-full h-10 justify-between bg-white border border-[#ebebeb] rounded-[8px] shadow-[0px_1px_2px_0px_rgba(10,13,20,0.03)]',
              'text-[14px] font-normal leading-[20px] tracking-[-0.084px]',
              'px-3 py-2', // Ensure consistent padding
              'hover:bg-white hover:border-[#ebebeb]',
              error && 'border-red-500',
              isRtl ? 'text-right' : 'text-left',
            )}
          >
            <span
              className={cn(
                'flex-1 truncate',
                displayText ? 'text-neutral-900' : 'text-muted-foreground',
                isRtl ? 'text-right' : 'text-left',
              )}
            >
              {displayText || placeholder}
            </span>
            <ChevronDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent
          className="w-full p-0"
          align={isRtl ? 'end' : 'start'}
          style={{ width: triggerRef.current?.offsetWidth }}
        >
          <div className="p-3 space-y-2" dir={isRtl ? 'rtl' : 'ltr'}>
            {/* Search Input */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="ابحث عن العناصر..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 h-9"
              />
            </div>

            {/* Action Buttons */}
            {values.length > 0 && (
              <div className="flex gap-2 pb-2 border-b border-[#ebebeb]">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleClearAll}
                  className={cn(
                    'h-8 px-3 text-[12px] font-medium border-red-200 text-red-600',
                    'hover:bg-red-50 hover:text-red-700 hover:border-red-300',
                    'focus:ring-2 focus:ring-red-200 focus:ring-offset-0'
                  )}
                >
                  مسح الكل
                </Button>
                {options.length > values.length && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handleSelectAll}
                    className={cn(
                      'h-8 px-3 text-[12px] font-medium border-[#005e75]/20 text-[#005e75]',
                      'hover:bg-[#005e75]/5 hover:text-[#005e75] hover:border-[#005e75]/30',
                      'focus:ring-2 focus:ring-[#005e75]/20 focus:ring-offset-0'
                    )}
                  >
                    تحديد الكل
                  </Button>
                )}
              </div>
            )}

            {/* Options List */}
            <div className="max-h-60 overflow-y-auto">
              {filteredOptions.length === 0 ? (
                <div className="py-6 text-center text-sm text-muted-foreground">
                  لا توجد عناصر.
                </div>
              ) : (
                <div className="space-y-1">
                  {filteredOptions.map((option) => (
                    <div
                      key={option.value}
                      onClick={() => handleSelect(option.value)}
                      className={cn(
                        'flex items-center gap-3 p-2 rounded-[4px] cursor-pointer',
                        'hover:bg-[#f8f9fa] transition-colors duration-150',
                        'text-[14px] font-normal leading-[20px] text-neutral-900'
                      )}
                    >
                      <div
                        className={cn(
                          'flex h-4 w-4 items-center justify-center rounded-sm border-2',
                          values.includes(option.value)
                            ? 'bg-[#005e75] border-[#005e75] text-white'
                            : 'border-[#d1d5db] bg-white hover:border-[#005e75]/30',
                        )}
                      >
                        {values.includes(option.value) && (
                          <Check className="h-3 w-3 stroke-[3]" />
                        )}
                      </div>
                      <span className="flex-1 select-none">{option.label}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </FormField>
  )
}