import { toast } from 'sonner'
import React from 'react'
import { CheckCircle } from '@/components/icons'

interface CustomToastProps {
  title: string
  description?: string
  icon?: React.ReactNode
}

// Custom Toast Component
const CustomToastContent: React.FC<CustomToastProps> = ({
  title,
  description,
  icon = <CheckCircle size={20} color="#10b981" />,
}) => {
  return (
    <div
      className="bg-white border border-slate-200 rounded-2xl shadow-lg p-6 min-w-[400px] max-w-[500px]"
      style={{
        fontFamily: 'IBM Plex Sans Arabic, sans-serif',
        direction: 'rtl',
        boxShadow:
          '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
      }}
    >
      <div className="flex items-start gap-3">
        <div className="flex h-full items-start pt-0.5">{icon}</div>
        <div className="flex-1">
          <h4 className="text-[15px] font-semibold text-slate-800 leading-tight">
            {title}
          </h4>
          {description && (
            <p className="text-[13px] text-slate-600 mt-2 leading-relaxed">
              {description}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

// Toast wrapper functions
export const showSuccessToast = (title: string, description?: string) => {
  return toast.custom(
    (t) => (
      <CustomToastContent
        title={title}
        description={description}
        icon={<CheckCircle size={20} color="#10b981" />}
      />
    ),
    { duration: 4000, position: 'bottom-left' },
  )
}

export const showErrorToast = (title: string, description?: string) => {
  return toast.custom(
    (t) => (
      <CustomToastContent
        title={title}
        description={description}
        icon={
          <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
            <span className="text-white text-xs">✕</span>
          </div>
        }
      />
    ),
    { duration: 4000, position: 'bottom-left' },
  )
}

export const showWarningToast = (title: string, description?: string) => {
  return toast.custom(
    (t) => (
      <CustomToastContent
        title={title}
        description={description}
        icon={
          <div className="w-5 h-5 bg-yellow-500 rounded-full flex items-center justify-center">
            <span className="text-white text-xs">!</span>
          </div>
        }
      />
    ),
    { duration: 4000, position: 'bottom-left' },
  )
}

// Re-export the original toast for other use cases
export { toast }
