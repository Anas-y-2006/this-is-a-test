import { useTranslation } from 'react-i18next'
import {
  ActionsMenu,
  type Action,
  type ActionsMenuProps,
} from '@/components/shared'
import { useCoursePageContext } from '../contexts/CoursePageContext'

type CategoryActionMenuProps = {
  id: string
  categoryName?: string
} & Omit<ActionsMenuProps, 'actions'>

export const CategoryActionMenu = ({
  id,
  categoryName,
  align,
  className,
  size,
  triggerClassName,
  triggerVariant,
}: CategoryActionMenuProps) => {
  const { t } = useTranslation()
  const {
    handleEditCategory,
    handleDeleteCategory,
  } = useCoursePageContext()

  const actions: Action[] = [
    {
      label: t('courses.categories.table.actions.edit'),
      onClick: () => handleEditCategory(id),
    },
    {
      label: t('courses.categories.table.actions.viewCourses'),
      onClick: () => {
        // Navigate to courses filtered by this category
        console.log('View courses for category:', id)
      },
    },
    {
      label: t('courses.categories.table.actions.deleteCategory'),
      onClick: () => handleDeleteCategory(id, categoryName),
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