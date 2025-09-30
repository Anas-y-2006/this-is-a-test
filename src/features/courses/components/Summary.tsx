import React from 'react'
import { useTranslation } from 'react-i18next'
import { Icon } from '@iconify/react/dist/iconify.js'
import { Badge } from '@/components/ui/badge'

export const CourseSummary: React.FC = () => {
  const { t } = useTranslation()

  const features = [
    {
      text: t('course.features.passingGrade'),
      icon: <Icon icon="tabler:check-square" className="w-5 h-5" />,
    },
    {
      text: t('course.features.weeklyMeetings'),
      icon: <Icon icon="tabler:clipboard-list" className="w-5 h-5" />,
    },
    {
      text: t('course.features.levels'),
      icon: <Icon icon="tabler:box" className="w-5 h-5" />,
    },
  ]

  return (
    <div className="flex items-end w-full gap-3">
      {features.map((feature, index) => (
        <Badge
          key={index}
          variant="outline"
          className="flex items-center justify-end gap-2 px-3.5 py-2 bg-white/40 backdrop-blur"
        >
          {feature.icon}
          <span className="text-sm text-white text-right whitespace-nowrap">
            {feature.text}
          </span>
        </Badge>
      ))}
    </div>
  )
}
