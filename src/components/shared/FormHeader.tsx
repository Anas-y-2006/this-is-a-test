import { ArrowLeftIcon } from 'lucide-react'
import React from 'react'
import { useTranslation } from 'react-i18next'

interface PageHeaderProps {
  title: string
  description: string
  showBackButton?: boolean
  onBackClick?: () => void
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  description,
  showBackButton = true,
  onBackClick,
}) => {
  const { i18n } = useTranslation()
  const isRtl = i18n.language === 'ar'

  return (
    <div className="flex items-start justify-start gap-3.5 relative self-stretch w-full">
      <div className="flex flex-col items-start justify-center gap-5 relative flex-1 grow">
        <div className="flex items-start justify-start gap-[297px] relative self-stretch w-full">
          <div className="inline-flex flex-col items-start gap-2 relative">
            <div
              className={`inline-flex items-center justify-start gap-4 relative ${
                isRtl ? 'flex-row-reverse' : ''
              }`}
            >
              <div className="w-fit font-medium text-gray-800 text-[28px] leading-[42px] whitespace-nowrap relative mt-[-1.00px] tracking-[0] [direction:rtl]">
                {title}
              </div>

              {showBackButton && (
                <div
                  className="inline-flex items-center gap-2.5 p-1 relative bg-gray-100 rounded-[30px] rotate-180 cursor-pointer hover:bg-gray-200 transition-colors"
                  onClick={onBackClick}
                >
                  <ArrowLeftIcon
                    className={`relative w-[22px] h-[22px] ${
                      isRtl ? '' : '-rotate-180'
                    }`}
                  />
                </div>
              )}
            </div>

            <div className="w-fit font-medium text-gray-500 text-[15px] leading-[22px] whitespace-nowrap relative tracking-[0] [direction:rtl]">
              {description}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
