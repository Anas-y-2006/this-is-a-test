import { useTranslation } from 'react-i18next'
import { useState } from 'react'
import { Link } from '@tanstack/react-router'
import {
  RiCheckboxCircleFill,
  RiAlertFill,
  RiForbidFill,
  RiBook2Fill,
} from 'react-icons/ri'
import { useClassLectures } from '../../api/useClassLectures'
import { GenericTable } from '@/components/shared/GenericTable'
import { Pagination } from '@/components/shared/Pagination'
import type { TableColumn } from '@/components/shared/GenericTableOld'
import type { LectureDisplayData } from '../../types/lectures'

interface LecturesTableProps {
  classId: string
  searchQuery?: string
  onSearchChange?: (query: string) => void
}

export const LecturesTable = ({
  classId,
  searchQuery = '',
  onSearchChange = () => {},
}: LecturesTableProps) => {
  const { t } = useTranslation()
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)

  const {
    data: lecturesResponse,
    isLoading,
    error,
  } = useClassLectures(classId, {
    Page: currentPage,
    Limit: pageSize,
  })

  const lecturesData = lecturesResponse?.data || []
  const pagination = lecturesResponse?.pagination

  const statusLabels = {
    completed: t('classes.lectures.status.completed'),
    scheduled: t('classes.lectures.status.scheduled'),
    missing_info: t('classes.lectures.status.missing_info'),
  }

  const columns: Array<TableColumn<LectureDisplayData>> = [
    {
      key: 'name',
      header: t('classes.lectures.table.name'),
      filterable: true,
      render: (item) => (
        <div className="flex items-center gap-3">
          <div className="bg-[#deeaed] p-1 rounded-full">
            <RiBook2Fill className="w-5 h-5 text-[#005e75]" />
          </div>
          <Link
            to="/classes/$classId/lectures/$lectureId"
            params={{ classId, lectureId: item.id }}
            className="text-sm font-medium text-[#005e75] hover:underline truncate"
          >
            {item.name}
          </Link>
        </div>
      ),
    },
    {
      key: 'attendance',
      header: t('classes.lectures.table.attendance'),
      width: 'w-48',
      filterable: false,
      render: (item) => (
        <div className="text-sm font-medium text-neutral-900 text-right">
          {item.attendance}
        </div>
      ),
    },
    {
      key: 'status',
      header: t('classes.lectures.table.status'),
      width: 'w-40',
      searchable: false,
      filterable: true,
      filterField: {
        key: 'status',
        label: t('classes.lectures.table.status'),
        type: 'multiSelect',
        options: [
          {
            label: statusLabels.completed,
            value: 'completed',
            count: lecturesData.filter((item) => item.status === 'completed')
              .length,
          },
          {
            label: statusLabels.scheduled,
            value: 'scheduled',
            count: lecturesData.filter((item) => item.status === 'scheduled')
              .length,
          },
          {
            label: statusLabels.missing_info,
            value: 'missing_info',
            count: lecturesData.filter((item) => item.status === 'missing_info')
              .length,
          },
        ],
      },
      render: (item) => {
        const statusConfig = {
          completed: {
            icon: RiCheckboxCircleFill,
            text: statusLabels.completed,
            iconColor: 'text-[#1fc16b]',
          },
          missing_info: {
            icon: RiAlertFill,
            text: statusLabels.missing_info,
            iconColor: 'text-[#fa7319]',
          },
          scheduled: {
            icon: RiForbidFill,
            text: statusLabels.scheduled,
            iconColor: 'text-[#5c5c5c]',
          },
        }

        const config = statusConfig[item.status] || {
          icon: RiForbidFill,
          text: item.status,
          iconColor: 'text-gray-500',
        }

        const Icon = config.icon

        return (
          <div className="bg-white border border-[#ebebeb] rounded-[6px] inline-flex items-center gap-1 px-2 py-1 rtl:flex-row-reverse">
            <Icon className={`w-4 h-4 ${config.iconColor}`} />
            <span className="text-xs font-medium text-[#5c5c5c]">
              {config.text}
            </span>
          </div>
        )
      },
    },
  ]

  if (isLoading) {
    return (
      <div className="w-full p-3 bg-white">
        <div className="flex items-center justify-center h-64">
          <div className="text-sm text-muted-foreground">
            {t('common.loading')}...
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="w-full p-3 bg-white">
        <div className="flex items-center justify-center h-64">
          <div className="text-sm text-red-500">
            {t('classes.table.states.errorLoadingData')}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full space-y-4">
      <div className="w-full overflow-hidden bg-white border border-[#ebebeb] rounded-[6px]">
        <GenericTable
          data={lecturesData}
          columns={columns}
          keyExtractor={(item) => item.id}
        />
      </div>

      {pagination && pagination.totalCount > 0 && (
        <Pagination
          currentPage={currentPage}
          totalPages={pagination.totalPages}
          totalItems={pagination.totalCount}
          pageSize={pageSize}
          onPageChange={setCurrentPage}
          showPageSizeSelector={true}
          onPageSizeChange={setPageSize}
        />
      )}
    </div>
  )
}
