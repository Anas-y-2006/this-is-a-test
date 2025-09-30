import React from 'react'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'

interface FormFieldProps {
  label?: string
  children: React.ReactNode
  className?: string
  required?: boolean
  error?: string
  htmlFor?: string
}

export function FormField({
  label,
  children,
  className,
  required = false,
  error,
  htmlFor,
}: FormFieldProps) {
  return (
    <div className={cn('flex flex-col gap-1', className)}>
      {label && (
        <Label
          htmlFor={htmlFor}
          className={cn(
            'text-[14px] font-medium text-neutral-900 leading-[20px] tracking-[-0.084px]',
          )}
        >
          {label}
          {required && <span className="text-red-500 mr-1">*</span>}
        </Label>
      )}
      {children}
      {error && <span className={cn('text-sm text-red-500')}>{error}</span>}
    </div>
  )
}
