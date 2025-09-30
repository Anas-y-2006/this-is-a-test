import React from 'react'
import { useTranslation } from 'react-i18next'
import { Icon } from '@iconify/react/dist/iconify.js'
import { CourseSummary } from './Summary'
import type {Action} from '@/components/shared/ActionMenu';
import { Badge, Button, Card, CardContent } from '@/components/ui'

import {  ActionsMenu } from '@/components/shared/ActionMenu'

interface CourseHeaderProps {
  category: string
}

export const CourseHeader: React.FC<CourseHeaderProps> = ({ category }) => {
  const { t, i18n } = useTranslation()
  const isRTL = i18n.language === 'ar'

  const actions: Array<Action> = [
    {
      label: t('actions.edit'),
      onClick: () => console.log('Edit clicked'),
      icon: 'tabler:pencil',
      showSeparator: true,
    },
    {
      label: t('actions.delete'),
      onClick: () => console.log('Delete clicked'),
      icon: 'tabler:trash',
      destructive: true,
      showSeparator: true,
    },
    {
      label: t('actions.reorder'),
      onClick: () => console.log('Reorder clicked'),
      icon: 'tabler:move',
    },
  ]

  return (
    <Card
      className="flex flex-col w-full p-5 space-y-2.5 rounded-lg border-0 relative overflow-hidden"
      style={{
        backgroundImage: `
      linear-gradient(150deg, transparent 0%, rgba(0, 0, 0, 0.63) 100%),
      url('/image-1.png')
    `,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <CardContent className="p-0">
        <div className="flex items-start justify-between">
          <div className="flex items-center justify-center h-9 gap-4">
            <Button
              variant="outline"
              size="icon"
              className="p-1 bg-gray-100 rounded-full rotate-180"
            >
              <Icon
                icon={isRTL ? 'tabler:arrow-left' : 'tabler:arrow-right'}
                className="w-5 h-5"
              />
            </Button>

            <Badge variant="outline" className="px-3 py-2 bg-white">
              <span className="text-sm text-gray-800 text-center">
                {category}
              </span>
            </Badge>
          </div>

          <div className="flex items-start gap-6">
            <ActionsMenu actions={actions} />
          </div>
        </div>

        <div className="flex flex-col items-start mt-2.5 px-3 space-y-6">
          <div className="flex flex-col items-start space-y-2 w-full">
            <h3 className="text-2xl font-medium text-white text-right">
              {t('course.title')}
            </h3>
            <p className="max-w-md text-sm text-white text-right">
              {t('course.description')}
            </p>
          </div>

          <CourseSummary />
        </div>
      </CardContent>
    </Card>
  )
}
