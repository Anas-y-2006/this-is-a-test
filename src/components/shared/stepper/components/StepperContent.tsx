import React from 'react'
import { cn } from '@/lib/utils'

interface StepperContentProps {
  children: React.ReactNode
  className?: string
}

export function StepperContent({ children, className }: StepperContentProps) {
  return <div className={cn('p-6', className)}>{children}</div>
}
