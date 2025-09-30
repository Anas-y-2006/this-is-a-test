import {  cva } from 'class-variance-authority'
import type {VariantProps} from 'class-variance-authority';
import { cn } from '@/lib/utils'

const statusBadgeVariants = cva(
  'inline-flex items-center justify-center px-2 py-0.5 rounded-full text-xs font-medium',
  {
    variants: {
      variant: {
        active: 'bg-[#ebf1ff] text-[#335cff]',
        completed: 'bg-[#e0faec] text-[#1fc16b]',
        inactive: 'bg-[#ffebec] text-[#fb3748]',
      },
    },
    defaultVariants: {
      variant: 'active',
    },
  },
)

export interface StatusBadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof statusBadgeVariants> {
  children: React.ReactNode
}

export const StatusBadge = ({
  className,
  variant,
  children,
  ...props
}: StatusBadgeProps) => {
  return (
    <div className={cn(statusBadgeVariants({ variant, className }))} {...props}>
      {children}
    </div>
  )
}
