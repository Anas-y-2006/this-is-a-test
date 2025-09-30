import { useTranslation } from 'react-i18next'
import { useMemo } from 'react'
import type { CourseResponseDto } from '../../types/course'
import type { TableColumn } from '@/components/shared/GenericTable'

import { GenericTable } from '@/components/shared/GenericTable'
import { CourseActionMenu } from '../CourseActionMenu'
import { getCourseDisplayName, getCourseStatus } from '../../utils/course-utils'
import { Badge } from '@/components/ui'

export interface CourseDisplayData {
  id: string
  name: string
  description: string | null
  categoryName: string
  classesPerWeek: number
  defaultSuccessMark: number
  status: 'active' | 'inactive'
  createdOn: string
  isActive: boolean
}

interface CoursesTableProps {
  data: Array<CourseDisplayData>
  isLoading?: boolean
}

export const CoursesTable = ({
  data,
  isLoading = false,
}: CoursesTableProps) => {
  const { t } = useTranslation()

  const statusLabels = useMemo(
    () => ({
      active: t('courses.status.active'),
      inactive: t('courses.status.inactive'),
    }),
    [t],
  )

  const columns: Array<TableColumn<CourseDisplayData>> = useMemo(
    () => [
      {
        key: 'name',
        header: t('courses.table.courseName'),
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
        key: 'categoryName',
        header: t('courses.table.category'),
        filterable: true,
        render: (item) => (
          <div className="text-sm text-neutral-900 truncate w-full">
            {item.categoryName}
          </div>
        ),
      },
      {
        key: 'classesPerWeek',
        header: t('courses.table.classesPerWeek'),
        filterable: true,
        render: (item) => (
          <div className="text-sm text-neutral-900 truncate w-full">
            {item.classesPerWeek}
          </div>
        ),
      },
      {
        key: 'defaultSuccessMark',
        header: t('courses.table.successMark'),
        filterable: true,
        render: (item) => (
          <div className="text-sm text-neutral-900 truncate w-full">
            {item.defaultSuccessMark}%
          </div>
        ),
      },
      {
        key: 'status',
        header: t('courses.table.status'),
        width: 'w-30',
        searchable: false,
        filterable: true,
        filterField: {
          key: 'status',
          label: t('courses.table.status'),
          type: 'multiSelect',
          options: [
            {
              label: statusLabels.active,
              value: 'active',
              count: data.filter((item) => item.status === 'active').length,
            },
            {
              label: statusLabels.inactive,
              value: 'inactive',
              count: data.filter((item) => item.status === 'inactive').length,
            },
          ],
        },
        render: (item) => (
          <Badge variant={item.status === 'active' ? 'success' : 'secondary'}>
            {statusLabels[item.status]}
          </Badge>
        ),
      },
      {
        key: 'actions',
        header: '',
        width: 'w-16',
        searchable: false,
        render: (item) => (
          <CourseActionMenu
            id={item.id}
            courseName={item.name}
            triggerVariant="ghost"
            className="shadow-0 border-1 px-2"
            triggerClassName="h-8 w-8 bg-[#f7f7f7] hover:rgba(247, 247, 247, 1) rounded-lg shadow-0"
          />
        ),
      },
    ],
    [t, statusLabels, data],
  )

  if (isLoading) {
    return (
      <div className="w-full space-y-4 p-1 bg-white">
        <div className="flex items-center justify-center h-64">
          <div className="text-sm text-gray-500">
            {t('courses.table.states.loading')}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full space-y-4 bg-white">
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

// Utility function to transform course data for display
export const transformCoursesForDisplay = (
  courses: Array<CourseResponseDto>,
  categories: Array<{ categoryId: number; categoryName: string | null }> = [],
): Array<CourseDisplayData> => {
  const categoryMap = new Map(
    categories.map((cat) => [
      cat.categoryId,
      cat.categoryName || 'Unknown Category',
    ]),
  )

  return courses.map((course) => ({
    id: course.courseId.toString(),
    name: getCourseDisplayName(course),
    description: course.description,
    categoryName: categoryMap.get(course.categoryId) || 'Unknown Category',
    classesPerWeek: course.classesPerWeek,
    defaultSuccessMark: course.defaultSuccessMark,
    status: getCourseStatus(course),
    createdOn: course.createdOn,
    isActive: course.isActive,
  }))
}
