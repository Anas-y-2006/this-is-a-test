import { useTranslation } from 'react-i18next'
import { Check, AlertCircle, XCircle, MinusCircle, Ban } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { StudentStatus } from '../types/students'

interface StudentStatusBadgeProps {
  status: StudentStatus
  onClick?: () => void
  className?: string
}

const statusConfig = {
  good: {
    icon: Check,
    bgColor: 'bg-green-50',
    textColor: 'text-green-700',
    iconColor: 'text-green-600',
    translationKey: 'classes.students.status.good',
  },
  warning: {
    icon: AlertCircle,
    bgColor: 'bg-yellow-50',
    textColor: 'text-yellow-700',
    iconColor: 'text-yellow-600',
    translationKey: 'classes.students.status.warning',
  },
  bad: {
    icon: XCircle,
    bgColor: 'bg-red-50',
    textColor: 'text-red-700',
    iconColor: 'text-red-600',
    translationKey: 'classes.students.status.bad',
  },
  withdrawn: {
    icon: MinusCircle,
    bgColor: 'bg-gray-50',
    textColor: 'text-gray-700',
    iconColor: 'text-gray-600',
    translationKey: 'classes.students.status.withdrawn',
  },
  kicked: {
    icon: Ban,
    bgColor: 'bg-red-100',
    textColor: 'text-red-800',
    iconColor: 'text-red-700',
    translationKey: 'classes.students.status.kicked',
  },
}

export const StudentStatusBadge = ({
  status,
  onClick,
  className,
}: StudentStatusBadgeProps) => {
  const { t } = useTranslation()
  const config = statusConfig[status]
  const Icon = config.icon

  const badgeClasses = cn(
    'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium transition-colors',
    config.bgColor,
    config.textColor,
    onClick && 'cursor-pointer hover:opacity-80',
    className,
  )

  const content = (
    <>
      <Icon className={cn('h-3 w-3', config.iconColor)} />
      <span>{t(config.translationKey)}</span>
    </>
  )

  if (onClick) {
    return (
      <button className={badgeClasses} onClick={onClick}>
        {content}
      </button>
    )
  }

  return <div className={badgeClasses}>{content}</div>
}