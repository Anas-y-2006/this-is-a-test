import React from 'react'
import { useTranslation } from 'react-i18next'
import { Icon } from '@iconify/react/dist/iconify.js'
import type {Action} from '@/components/shared/ActionMenu';
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {  ActionsMenu } from '@/components/shared/ActionMenu'

export const CourseLevels: React.FC = () => {
  const { t } = useTranslation()

  const levelActions: Array<Action> = [
    {
      label: t('actions.edit'),
      onClick: () => console.log('Edit level clicked'),
      icon: 'tabler:pencil',
      showSeparator: true,
    },
    {
      label: t('actions.delete'),
      onClick: () => console.log('Delete level clicked'),
      icon: 'tabler:trash',
      destructive: true,
      showSeparator: true,
    },
    {
      label: t('actions.reorder'),
      onClick: () => console.log('Reorder level clicked'),
      icon: 'tabler:move',
    },
  ]

  const levels = [
    { id: 1, title: 'المستوى المبتدأ' },
    { id: 2, title: 'المستوى المتوسط' },
    { id: 3, title: 'المستوى الجيد' },
    { id: 4, title: 'المستوى المحترف' },
  ]

  const badges = [
    {
      id: 1,
      text: (
        <span className="[direction:rtl]">
          عدد المحتوى <span>10</span>
        </span>
      ),
      icon: 'tabler:book',
      alt: 'Books',
    },
    {
      id: 2,
      text: (
        <span className="[direction:rtl]">
          علامة النجاح <span>60%</span>
        </span>
      ),
      icon: 'tabler:checkbox',
      alt: 'Checkbox',
    },
    {
      id: 3,
      text: <span className="[direction:rtl]">3 لقاءات اسبوعيا</span>,
      icon: 'tabler:clipboard-list',
      alt: 'Clipboard list',
    },
  ]

  return (
    <div className="flex flex-col items-start gap-4 w-full">
      {levels.map((level) => (
        <Card
          key={level.id}
          className="w-full border border-solid border-[#e1e3e5] rounded-2xl overflow-hidden bg-pure-white50"
        >
          <CardContent className="flex items-center justify-between p-4">
            <div className="inline-flex items-center gap-5">
              <div className="flex w-10 h-10 items-center justify-center gap-2 p-2 bg-[#0ba5ec14] rounded-[20px]">
                <Icon
                  icon="tabler:box-multiple"
                  className="w-5 h-5"
                  color="#005e75"
                />
              </div>

              <div className="text-[#2f2b3de6] text-[15px] leading-[22px] whitespace-nowrap relative w-fit font-medium text-right">
                {level.title}
              </div>

              <div className="flex items-center justify-start gap-3">
                {badges.map((badge) => (
                  <Badge
                    key={badge.id}
                    className="inline-flex items-center justify-end gap-2 px-3.5 py-[7px] bg-[#f8f7fa] rounded-lg backdrop-blur-md"
                  >
                    <Icon
                      icon={badge.icon}
                      className="relative text-black size-10 "
                    />
                    <div className="relative w-fit font-normal text-[#2f2b3d8c] text-[13px] leading-[18px]">
                      {badge.text}
                    </div>
                  </Badge>
                ))}
              </div>
            </div>

            <div className="inline-flex items-center justify-end gap-6">
              <ActionsMenu
                actions={levelActions}
                triggerClassName="p-1 bg-[#005e751a] rounded-md"
              />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
