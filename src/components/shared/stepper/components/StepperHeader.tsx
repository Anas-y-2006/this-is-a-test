import React from 'react'
import type { StepConfig } from '../types/type'
import { cn } from '@/lib/utils'
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import { CircleCheck } from 'lucide-react'
import { CheckCircle } from '@/components/icons'

interface StepperHeaderProps<TData> {
  steps: Array<StepConfig<TData>>
  currentStep: number
  stepValidation: Record<number, boolean>
  onStepClick: (step: number) => void
  allowStepNavigation: boolean
  showStepNumbers: boolean
  showProgressBar: boolean
  isRtl: boolean
}

export function StepperHeader<TData>({
  steps,
  currentStep,
  stepValidation,
  onStepClick,
  allowStepNavigation,
  showStepNumbers,
  showProgressBar,
}: StepperHeaderProps<TData>) {
  const getStepStatus = (stepIndex: number) => {
    if (stepIndex === currentStep) return 'active'
    if (stepIndex < currentStep && stepValidation[stepIndex]) return 'completed'
    if (stepIndex < currentStep) return 'visited'
    return 'pending'
  }

  const getStepNumber = (stepIndex: number) => {
    return stepIndex + 1
  }

  return (
    <div className="p-6 pb-0">
      <div className="flex flex-col gap-6">
        {/* Step Navigation using Breadcrumb */}
        <Breadcrumb>
          <BreadcrumbList className="gap-4">
            {steps.map((step, index) => {
              const stepNumber = getStepNumber(index)
              const status = getStepStatus(index)
              const isActive = index === currentStep
              const isCompleted = status === 'completed'
              const isClickable = allowStepNavigation && index <= currentStep

              return (
                <React.Fragment key={index}>
                  <BreadcrumbItem className="flex items-center gap-2">
                    {showStepNumbers && (
                      <div
                        className={cn(
                          'flex items-center justify-center w-5 h-5 rounded-full p-0.5',
                          isActive
                            ? 'bg-[#005e75]'
                            : isCompleted
                              ? 'bg-[#1fc16b]'
                              : 'bg-white border-2 border-[#ebebeb]',
                        )}
                      >
                        {isCompleted ? (
                          // <div className="w-2 h-2 bg-white rounded-full" />
                          <CheckCircle color="rgba(31, 193, 107, 1)" />
                        ) : (
                          <span
                            className={cn(
                              'text-[12px] font-medium leading-[16px] text-center w-4',
                              isActive ? 'text-white' : 'text-[#5c5c5c]',
                            )}
                          >
                            {stepNumber}
                          </span>
                        )}
                      </div>
                    )}
                    {isActive ? (
                      <BreadcrumbPage
                        className={cn(
                          'text-[14px] font-normal leading-[20px] tracking-[-0.084px] text-nowrap text-neutral-900',
                        )}
                      >
                        {step.title}
                      </BreadcrumbPage>
                    ) : (
                      <BreadcrumbLink
                        asChild
                        className={cn(
                          'text-[14px] font-normal leading-[20px] tracking-[-0.084px] text-nowrap text-neutral-900',
                          isClickable &&
                            'cursor-pointer hover:opacity-80 transition-opacity',
                        )}
                        onClick={() => isClickable && onStepClick(index)}
                      >
                        <span>{step.title}</span>
                      </BreadcrumbLink>
                    )}
                  </BreadcrumbItem>

                  {/* Separator - only show between steps */}
                  {index < steps.length - 1 && (
                    <BreadcrumbSeparator className="rtl:rotate-180" />
                  )}
                </React.Fragment>
              )
            })}
          </BreadcrumbList>
        </Breadcrumb>

        {/* Progress bar */}
        {showProgressBar && <div className="bg-[#d1d1d1] h-px w-full" />}
      </div>
    </div>
  )
}
