import { createFileRoute } from '@tanstack/react-router'
import { ArrowUpDown, MoreHorizontal } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { DataTable } from '@/components/shared'
import { Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger } from '@/components/ui'

const data = [
  { id: 1, name: 'Gender', values: ['Male', 'Female'], isActive: true },
  {
    id: 2,
    name: 'Education Level',
    values: ['Primary', 'Secondary', 'University'],
    isActive: true,
  },
  { id: 3, name: 'Language', values: ['Arabic', 'English'], isActive: true },
]

export const Route = createFileRoute('/_dashboard/management/lookups')({
  component: LookupsPage,
})

function LookupsPage() {
  const { t } = useTranslation()

  const columns = [
    {
      accessorKey: 'name',
      header: ({ column }: { column: any }) => (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
        >
          {t('common.name')}
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      ),
    },
    {
      accessorKey: 'values',
      header: t('common.values'),
      cell: ({ row }: { row: any }) => row.original.values.join(', '),
    },
    {
      accessorKey: 'isActive',
      header: t('common.status'),
      cell: ({ row }: { row: any }) => (
        <span
          className={row.original.isActive ? 'text-green-600' : 'text-red-600'}
        >
          {row.original.isActive ? t('common.active') : t('common.inactive')}
        </span>
      ),
    },
    {
      id: 'actions',
      header: t('common.actions'),
      cell: ({ row }: { row: any }) => {
        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem
                onClick={() => console.log('Edit', row.original.id)}
              >
                {t('common.edit')}
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => console.log('View details', row.original.id)}
              >
                {t('common.view')}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )
      },
    },
  ]

  return (
    <div className="p-6 bg-white">
      <DataTable
        columns={columns}
        data={data}
        title={t('navigation.management.items.lookups')}
        onAdd={() => console.log('Add new lookup')}
      />
    </div>
  )
}
