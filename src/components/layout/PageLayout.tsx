import React from 'react'
import { Card } from '../ui/card'

interface PageLayoutProps {
  children: React.ReactNode
  className?: string
}

export const PageLayout: React.FC<PageLayoutProps> = ({
  children,
  className = '',
}) => {
  return (
    <Card
      className={`flex flex-col w-full items-start  p-6 bg-white border-0 rounded-md ${className}`}
    >
      <div className="flex flex-col items-end gap-7 relative self-stretch w-full">
        {children}
      </div>
    </Card>
  )
}
