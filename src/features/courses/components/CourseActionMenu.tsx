import { useTranslation } from 'react-i18next'
import {
  ActionsMenu,
  type Action,
  type ActionsMenuProps,
} from '@/components/shared'
import { useCoursePageContext } from '../contexts/CoursePageContext'

type CourseActionMenuProps = {
  id: string
  courseName?: string
} & Omit<ActionsMenuProps, 'actions'>

export const CourseActionMenu = ({
  id,
  courseName,
  align,
  className,
  size,
  triggerClassName,
  triggerVariant,
}: CourseActionMenuProps) => {
  const { t } = useTranslation()
  const {
    handleEditCourse,
    handleDeleteCourse,
  } = useCoursePageContext()

  const actions: Action[] = [
    {
      label: t('courses.table.actions.edit'),
      onClick: () => handleEditCourse(id),
    },
    {
      label: t('courses.table.actions.viewDetails'),
      onClick: () => {
        // Navigate to course details page
        console.log('View course details:', id)
      },
    },
    {
      label: t('courses.table.actions.deleteCourse'),
      onClick: () => handleDeleteCourse(id, courseName),
      destructive: true,
    },
  ]

  return (
    <ActionsMenu
      actions={actions}
      align={align}
      className={className}
      size={size}
      triggerClassName={triggerClassName}
      triggerVariant={triggerVariant}
      triggerText={t('common.actions')}
    />
  )
}