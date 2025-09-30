import React from 'react'
import { PlusIcon } from 'lucide-react'
import { Button } from '../ui/button'
import { Card, CardContent } from '../ui/card'

interface EmptyStateProps {
  title: string
  description: string
  buttonText?: string
  onButtonClick?: () => void
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  buttonText,
  onButtonClick,
}) => {
  return (
    <div className="w-full h-full p-2 lg:p-4">
      <div className="bg-white flex h-full w-full flex-col items-center justify-center ">
        <div className="flex flex-col items-center w-full gap-8">
          <img className="relative" alt="empty" src="/empty.svg" />
          <div className="flex flex-col items-center gap-2 w-full">
            <h2 className="text-lg font-black text-[#2f2b3de6]">{title}</h2>
            <p className="text-sm font-medium text-[#2f2b3d8c]">
              {description}
            </p>
          </div>
        </div>

        {/* <Button
          variant="outline"
          className="bg-[#005e7529] text-[#004b5e] rounded-lg shadow-light-elevation-primary-primary-shadow-sm"
          onClick={onButtonClick}
        >
          <div className="flex items-center gap-2.5">
            <span className="text-lg font-medium">{buttonText}</span>
            <PlusIcon className="w-5 h-5" />
          </div>
        </Button> */}
      </div>
    </div>
  )
}
