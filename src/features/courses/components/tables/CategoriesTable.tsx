import { useTranslation } from 'react-i18next'
import { useMemo } from 'react'
import type { CategoryResponseDto } from '../../types/category'
import type { TableColumn } from '@/components/shared/GenericTable'

import { GenericTable } from '@/components/shared/GenericTable'
import { CategoryActionMenu } from '../CategoryActionMenu'
import { getCategoryDisplayName } from '../../utils/category-utils'

export interface CategoryDisplayData {
  id: string
  name: string
  description: string | null
  courseCount: number
  createdOn: string
}

interface CategoriesTableProps {
  data: Array<CategoryDisplayData>
  isLoading?: boolean
}

export const CategoriesTable = ({
  data,
  isLoading = false,
}: CategoriesTableProps) => {
  const { t } = useTranslation()

  const columns: Array<TableColumn<CategoryDisplayData>> = useMemo(
    () => [
      {
        key: 'name',
        header: t('courses.categories.table.categoryName'),
        filterable: true,
        render: (item) => (
          <div className="flex flex-col gap-0.5">
            <div className="text-sm text-primary font-medium truncate">
              {item.name}
            </div>
            {item.description && (
              <div className="text-xs text-[#5c5c5c] truncate">
                {item.description}
              </div>
            )}
          </div>
        ),
      },
      {
        key: 'description',
        header: t('courses.categories.table.description'),
        filterable: true,
        render: (item) => (
          <div className="text-sm text-neutral-900 truncate w-full">
            {item.description || '-'}
          </div>
        ),
      },
      {
        key: 'courseCount',
        header: t('courses.categories.table.courseCount'),
        filterable: true,
        render: (item) => (
          <div className="text-sm text-neutral-900 truncate w-full">
            {item.courseCount} {t('courses.categories.table.courses')}
          </div>
        ),
      },
      {
        key: 'createdOn',
        header: t('courses.categories.table.createdOn'),
        filterable: true,
        render: (item) => (
          <div className="text-sm text-neutral-900 truncate w-full">
            {new Date(item.createdOn).toLocaleDateString()}
          </div>
        ),
      },
      {
        key: 'actions',
        header: '',
        width: 'w-16',
        searchable: false,
        render: (item) => (
          <CategoryActionMenu
            id={item.id}
            categoryName={item.name}
            triggerVariant="ghost"
            className="shadow-0 border-1 px-2"
            triggerClassName="h-8 w-8 bg-[#f7f7f7] hover:rgba(247, 247, 247, 1) rounded-lg shadow-0"
          />
        ),
      },
    ],
    [t],
  )

  if (isLoading) {
    return (
      <div className="w-full space-y-4 p-1 bg-white">
        <div className="flex items-center justify-center h-64">
          <div className="text-sm text-gray-500">
            {t('courses.categories.table.states.loading')}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full space-y-4 p-3 bg-white">
      {/* Table Container with proper overflow handling */}
      <div className="w-full overflow-hidden">
        <GenericTable
          data={data}
          columns={columns}
          keyExtractor={(item) => item.id}
        />
      </div>
    </div>
  )
}

// Utility function to transform category data for display
export const transformCategoriesForDisplay = (
  categories: Array<CategoryResponseDto>,
  courseCounts: Array<{ categoryId: number; count: number }> = [],
): Array<CategoryDisplayData> => {
  const countMap = new Map(
    courseCounts.map((item) => [item.categoryId, item.count]),
  )

  return categories.map((category) => ({
    id: category.categoryId.toString(),
    name: getCategoryDisplayName(category),
    description: category.categoryDescription,
    courseCount: countMap.get(category.categoryId) || 0,
    createdOn: category.createdOn,
  }))
}
