import React from 'react'
import { Button } from '../ui/button'

export interface ActionButton {
  label: string
  onClick: () => void
  variant?: 'default' | 'outline' | 'ghost' | 'destructive'
  className?: string
  disabled?: boolean
}

interface ActionButtonsProps {
  primaryButton?: ActionButton
  secondaryButton?: ActionButton
  additionalButtons?: Array<ActionButton>
  className?: string
}

export const ActionButtons: React.FC<ActionButtonsProps> = ({
  primaryButton,
  secondaryButton,
  additionalButtons = [],
  className = '',
}) => {
  return (
    <div
      className={`flex flex-row-reverse justify-between relative self-stretch w-full ${className}`}
    >
      {primaryButton && (
        <Button
          className={`flex flex-col w-[150px] h-12 items-center justify-center relative bg-[#005e75] rounded-lg overflow-hidden shadow-md ${primaryButton.className || ''}`}
          onClick={primaryButton.onClick}
          disabled={primaryButton.disabled}
        >
          <span className="relative w-fit mt-[-1.00px] font-medium text-white text-[17px] text-left tracking-[0] leading-[26px] whitespace-nowrap ">
            {primaryButton.label}
          </span>
        </Button>
      )}

      <div className="flex items-center gap-3">
        {additionalButtons.map((button, index) => (
          <Button
            key={index}
            variant={button.variant || 'outline'}
            className={`flex flex-col w-[150px] h-12 items-center justify-center relative ${
              button.variant === 'outline'
                ? 'bg-white rounded-md overflow-hidden border border-solid border-[#005e75]/40'
                : ''
            } ${button.className || ''}`}
            onClick={button.onClick}
            disabled={button.disabled}
          >
            <span
              className={`relative w-fit mt-[-1.00px] font-medium text-[15px] text-left tracking-[0] leading-[22px] whitespace-nowrap  ${
                button.variant === 'outline' ? 'text-[#005e75]' : ''
              }`}
            >
              {button.label}
            </span>
          </Button>
        ))}

        {secondaryButton && (
          <Button
            variant={secondaryButton.variant || 'outline'}
            className={`flex flex-col w-[150px] h-12 items-center justify-center relative bg-white rounded-md overflow-hidden border border-solid border-[#005e75]/40 ${secondaryButton.className || ''}`}
            onClick={secondaryButton.onClick}
            disabled={secondaryButton.disabled}
          >
            <span className="relative w-fit mt-[-1.00px] font-medium border-[#005e75] text-[15px] text-left tracking-[0] leading-[22px] whitespace-nowrap  ">
              {secondaryButton.label}
            </span>
          </Button>
        )}
      </div>
    </div>
  )
}
