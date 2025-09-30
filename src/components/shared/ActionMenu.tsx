import React from 'react'

import { Icon } from '@iconify/react/dist/iconify.js'
import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  Separator,
} from '@/components/ui'

import { cn } from '@/lib/utils'

export interface Action {
  label: string
  onClick: () => void
  icon?: string
  destructive?: boolean
  showSeparator?: boolean
}

export interface ActionsMenuProps {
  actions: Array<Action>
  align?: 'start' | 'end' | 'center'
  className?: string
  triggerClassName?: string
  triggerVariant?: 'outline' | 'ghost' | 'secondary' | 'default'
  size?: 'default' | 'sm' | 'icon' | 'lg'
  triggerText?: string
}

export const ActionsMenu: React.FC<ActionsMenuProps> = ({
  actions,
  align = 'start',
  className,
  triggerClassName = 'p-1 bg-white',
  triggerVariant = 'outline',
  size = 'icon',
  triggerText,
}) => {
  const isIconSize = size === 'icon'
  
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant={triggerVariant}
          size={size}
          className={triggerClassName}
        >
          {isIconSize ? (
            <Icon icon="tabler:dots" className="w-6 h-6" />
          ) : (
            <div className="flex items-center gap-2">
              <span>{triggerText || 'Actions'}</span>
              <Icon icon="tabler:chevron-down" className="w-4 h-4" />
            </div>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align={align} className={className}>
        {actions.map((action, index) => (
          <React.Fragment key={index}>
            <DropdownMenuItem
              className={cn(
                'flex justify-end gap-2',
                action.destructive &&
                  'text-red-600 focus:text-red-600 focus:bg-red-50',
              )}
              onClick={action.onClick}
            >
              <span className="text-right">{action.label}</span>
              {action.icon && <Icon icon={action.icon} className="w-4 h-4" />}
            </DropdownMenuItem>
            {action.showSeparator && <Separator className="my-1" />}
          </React.Fragment>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
