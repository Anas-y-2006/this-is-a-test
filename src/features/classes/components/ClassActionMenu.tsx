import { useTranslation } from 'react-i18next'
import {
  ActionsMenu,
  type Action,
  type ActionsMenuProps,
} from '@/components/shared'
import { useClassPageContext } from '../contexts/ClassPageContext'

type ClassActionMenuProps = {
  id: string
} & Omit<ActionsMenuProps, 'actions'>

export const ClassActionMenu = ({
  id,
  align,
  className,
  size,
  triggerClassName,
  triggerVariant,
}: ClassActionMenuProps) => {
  const { t } = useTranslation()
  const {
    handleEdit,
    handleAddStudent,
    handleApproveGrades,
    handleCopyWhatsAppLink,
    handleDelete,
  } = useClassPageContext()

  const actions: Action[] = [
    {
      label: t('classes.table.actions.edit'),
      onClick: () => handleEdit(id),
    },
    {
      label: t('classes.table.actions.addStudent'),
      onClick: () => handleAddStudent(id),
    },
    {
      label: t('classes.table.actions.approveGrades'),
      onClick: () => handleApproveGrades(id),
    },
    {
      label: t('classes.table.actions.copyWhatsAppLink'),
      onClick: () => handleCopyWhatsAppLink(id),
    },
    {
      label: t('classes.table.actions.deleteClass'),
      onClick: () => handleDelete(id),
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
