import { createFileRoute } from '@tanstack/react-router'
import { ArrowUpDown, MoreHorizontal } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { DataTable } from '@/components/shared'
import { Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger } from '@/components/ui'

// Dummy data
const data = [
  {
    id: 1,
    name: 'United Arab Emirates',
    code: 'UAE',
    phoneCode: '+971',
    isActive: true,
  },
  {
    id: 2,
    name: 'Saudi Arabia',
    code: 'KSA',
    phoneCode: '+966',
    isActive: true,
  },
  { id: 3, name: 'Egypt', code: 'EGY', phoneCode: '+20', isActive: false },
  { id: 4, name: 'Kuwait', code: 'KWT', phoneCode: '+965', isActive: true },
  { id: 5, name: 'Qatar', code: 'QAT', phoneCode: '+974', isActive: true },
]

export const Route = createFileRoute('/_dashboard/management/countries')({
  component: CountriesPage,
})

function CountriesPage() {
  const { t } = useTranslation()

  const columns = [
    {
      accessorKey: 'name',
      header: ({ column }: { column: any }) => (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
        >
          {t('navigation.management.items.countries')}
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      ),
    },
    {
      accessorKey: 'code',
      header: t('common.code'),
    },
    {
      accessorKey: 'phoneCode',
      header: t('common.phoneCode'),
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
      // header: t('common.actions'),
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
        title={t('navigation.management.items.countries')}
        onAdd={() => console.log('Add new country')}
      />
    </div>
  )
}
