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
  { id: 1, name: 'Admin', description: 'Full system access', usersCount: 5 },
  {
    id: 2,
    name: 'Teacher',
    description: 'Course management access',
    usersCount: 15,
  },
  { id: 3, name: 'Student', description: 'Limited access', usersCount: 150 },
  {
    id: 4,
    name: 'Moderator',
    description: 'Content moderation access',
    usersCount: 8,
  },
  { id: 5, name: 'Guest', description: 'View only access', usersCount: 300 },
]

export const Route = createFileRoute('/_dashboard/management/roles')({
  component: RolesPage,
})

function RolesPage() {
  const { t } = useTranslation()

  const columns = [
    {
      accessorKey: 'name',
      header: ({ column }: { column: any }) => (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
        >
          Role Name
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      ),
    },
    {
      accessorKey: 'description',
      header: 'Description',
    },
    {
      accessorKey: 'usersCount',
      header: 'Users Count',
    },
    {
      id: 'actions',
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
    <div className="p-6">
      <DataTable
        title={t('navigation.management.items.roles')}
        columns={columns}
        data={data}
        onAdd={() => console.log('Add new role')}
      />
    </div>
  )
}
