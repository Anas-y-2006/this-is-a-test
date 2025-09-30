import React from 'react'
import { Card, CardContent, CardTitle } from '../ui/card'

interface FormSectionProps {
  title: string
  children: React.ReactNode
  className?: string
}

export const FormSection: React.FC<FormSectionProps> = ({
  title,
  children,
  className = '',
}) => {
  return (
    <Card
      className={`flex flex-col relative gap-4 p-5 self-stretch w-full bg-gray-50 rounded-[10px] border border-solid border-gray-300 ${className}`}
    >
      <CardTitle className="w-fit mt-[-1.00px] font-medium text-gray-800 text-lg leading-7 whitespace-nowrap relative tracking-[0]">
        {title}
      </CardTitle>

      <CardContent className="flex flex-col gap-4 relative self-stretch w-full p-0">
        {children}
      </CardContent>
    </Card>
  )
}
