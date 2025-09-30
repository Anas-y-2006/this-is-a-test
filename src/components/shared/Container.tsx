import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export function Container({
  className,
  children,
}: {
  className?: string
  children: ReactNode
}) {
  return (
    <div
      className={cn(
        'mx-auto w-full h-full border-none p-2 lg:p-4 justify-center ',
        className,
      )}
    >
      <div className="h-full w-full rounded-lg flex flex-col items-center justify-center">
        {children}
      </div>
    </div>
  )
}
