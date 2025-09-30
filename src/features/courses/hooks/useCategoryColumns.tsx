import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { ActionsMenu } from '@/components/shared/ActionMenu'

export function useCategoryColumns() {
  const { t } = useTranslation()

  return useMemo(
    () => [
      {
        id: 'name',
        header: t('categories.table.headers.name'),
        accessorFn: (row: any) => row.id,
      },
      {
        id: 'description',
        header: t('categories.table.headers.description'),
        accessorFn: (row: any) => row.name,
      },
      {
        id: 'actions',
        // header: t('common.actions'),
        cell: ({ row }: { row: any }) => {
          return (
            <ActionsMenu
              triggerVariant="ghost"
              actions={[
                {
                  label: t('common.edit'),
                  onClick: () => console.log('Edit clicked'),
                  icon: 'tabler:pencil',
                  showSeparator: true,
                },
                {
                  label: t('common.delete'),
                  onClick: () => console.log('Delete clicked'),
                  icon: 'tabler:trash',
                  destructive: true,
                },
              ]}
            />
          )
        },
      },
    ],
    [t],
  )
}
