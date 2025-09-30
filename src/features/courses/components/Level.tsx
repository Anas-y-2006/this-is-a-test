import { Icon } from '@iconify/react'
import type { LevelBadge } from '../types/level'
import type {Action} from '@/components/shared/ActionMenu';
import {  ActionsMenu } from '@/components/shared/ActionMenu'
import { Badge, Card, CardContent } from '@/components/ui'


interface LevelProps {
  title: string
  badges: Array<LevelBadge>
  levelActions: Array<Action>
}

export const Level = ({ title, badges, levelActions }: LevelProps) => {
  return (
    <Card className="w-full h-19 border border-solid border-[#e1e3e5] rounded-2xl overflow-hidden bg-pure-white50">
      <CardContent className="flex items-center justify-between p-4">
        <div className="inline-flex items-center gap-5">
          <div className="flex w-10 h-10 items-center justify-center gap-2 p-2 bg-[#0ba5ec14] rounded-[20px]">
            <Icon
              icon="tabler:box-multiple"
              className="w-5 h-5"
              color="#36BFF9"
            />
          </div>

          <div className="text-[#2f2b3de6] text-[15px] leading-[22px] whitespace-nowrap relative w-fit font-medium text-right">
            {title}
          </div>

          <div className="flex items-center gap-3">
            {badges.map((badge, index) => (
              <Badge
                key={index}
                className="flex items-center gap-2 px-3.5 py-[7px] bg-[#f8f7fa] rounded-lg backdrop-blur-md"
              >
                <Icon
                  icon={badge.icon}
                  className="text-[#2F2B3D]/60 !h-5 !w-5"
                />
                <div className="relative w-fit font-normal text-[#2f2b3d8c]/80 text-[13px] leading-[18px]">
                  {badge.text}
                </div>
              </Badge>
            ))}
          </div>
        </div>

        <div className="inline-flex items-center  gap-6">
          <ActionsMenu
            actions={levelActions}
            triggerClassName="p-1 bg-[#005e751a] rounded-md"
          />
        </div>
      </CardContent>
    </Card>
  )
}
