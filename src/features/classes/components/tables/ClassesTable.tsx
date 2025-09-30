import { useTranslation } from 'react-i18next'
import { useCallback, useMemo, useState } from 'react'
import { StatusBadge } from '../StatusBadge'
import type { ClassDisplayData, PaginationResponseDto } from '../../types/class'
import type { FilterField, FilterState } from '@/types/filter'
import type { TableColumn } from '@/components/shared/GenericTableOld'
import type { Action } from '@/components/shared/ActionMenu'

import { Pagination } from '@/components/shared/Pagination'
import { Link } from '@tanstack/react-router'
import { GenericTable } from '@/components/shared/GenericTable'
import { SearchIconInput } from '@/components/shared/SearchIconInput'
import { FilterDropdown } from '@/components/shared'
import { ClassActionMenu } from '../ClassActionMenu'

interface ClassesTableProps {
  data: Array<ClassDisplayData>
  searchQuery: string
  onSearchChange: (query: string) => void
  currentPage: number
  totalPages: number
  pagination?: PaginationResponseDto
  onPageChange: (page: number) => void
  onEdit: (id: string) => void
  onAddStudent: (id: string) => void
  onApproveGrades: (id: string) => void
  onCopyWhatsAppLink: (id: string) => void
  onDelete: (id: string) => void
}

export const ClassesTable = ({
  data,
  searchQuery,
  onSearchChange,
  currentPage,
  totalPages,
  pagination,
  onPageChange,
  onEdit,
  onAddStudent,
  onApproveGrades,
  onCopyWhatsAppLink,
  onDelete,
}: ClassesTableProps) => {
  const { t } = useTranslation()
  const [filterState, setFilterState] = useState<FilterState>({
    conditions: [],
    isActive: false,
  })

  const filterFields: Array<FilterField> = [
    {
      key: 'status',
      label: t('classes.table.status'),
      type: 'select',
      options: [
        { label: t('classes.status.active'), value: 'active' },
        { label: t('classes.status.completed'), value: 'completed' },
        { label: t('classes.status.inactive'), value: 'inactive' },
      ],
    },
    {
      key: 'academicTerm',
      label: t('classes.table.academicTerm'),
      type: 'text',
      options: [],
    },
    {
      key: 'course',
      label: t('classes.table.course'),
      type: 'text',
      options: [],
    },
  ]

  const statusLabels = useMemo(
    () => ({
      active: t('classes.status.active'),
      completed: t('classes.status.completed'),
      inactive: t('classes.status.inactive'),
    }),
    [t],
  )

  const createActions = useCallback(
    (item: ClassDisplayData): Array<Action> => [
      {
        label: t('classes.table.actions.edit'),
        onClick: () => onEdit(item.id),
      },
      {
        label: t('classes.table.actions.addStudent'),
        onClick: () => onAddStudent(item.id),
      },
      {
        label: t('classes.table.actions.approveGrades'),
        onClick: () => onApproveGrades(item.id),
      },
      {
        label: t('classes.table.actions.copyWhatsAppLink'),
        onClick: () => onCopyWhatsAppLink(item.id),
      },
      {
        label: t('classes.table.actions.deleteClass'),
        onClick: () => onDelete(item.id),
        destructive: true,
      },
    ],
    [t, onEdit, onAddStudent, onApproveGrades, onCopyWhatsAppLink, onDelete],
  )

  const columns: Array<TableColumn<ClassDisplayData>> = useMemo(
    () => [
      {
        key: 'section',
        header: t('classes.table.section'),
        filterable: true,
        render: (item) => (
          <div className="flex flex-col gap-0.5">
            <Link
              className="text-sm text-primary font-medium  truncate"
              to="/classes/$classId"
              params={{ classId: item.id }}
            >
              {item.section.name}
            </Link>
            <div className="text-xs text-[#5c5c5c] ">
              {item.section.studentCount}
            </div>
          </div>
        ),
      },
      {
        key: 'academicTerm',
        header: t('classes.table.academicTerm'),
        filterable: true,
        render: (item) => (
          <div className="text-sm text-neutral-900  truncate w-full">
            {item.academicTerm}
          </div>
        ),
      },
      {
        key: 'course',
        header: t('classes.table.course'),
        filterable: true,
        render: (item) => (
          <div className="text-sm text-neutral-900  truncate w-full">
            {item.course}
          </div>
        ),
      },
      {
        key: 'scheduleDays',
        header: t('classes.table.scheduleDays'),
        filterable: true,
        render: (item) => (
          <div className="text-sm text-neutral-900  truncate w-full">
            {item.scheduleDays}
          </div>
        ),
      },
      {
        key: 'status',
        header: t('classes.table.status'),
        width: 'w-30',
        searchable: false,
        filterable: true,
        filterField: {
          key: 'status',
          label: t('classes.table.status'),
          type: 'multiSelect',
          options: [
            {
              label: statusLabels.active,
              value: 'active',
              count: data.filter((item) => item.status === 'active').length,
            },
            {
              label: statusLabels.completed,
              value: 'completed',
              count: data.filter((item) => item.status === 'completed').length,
            },
            {
              label: statusLabels.inactive,
              value: 'inactive',
              count: data.filter((item) => item.status === 'inactive').length,
            },
          ],
        },
        render: (item) => (
          <StatusBadge variant={item.status}>
            {statusLabels[item.status]}
          </StatusBadge>
        ),
      },
      {
        key: 'actions',
        header: '',
        width: 'w-16',
        searchable: false,
        render: (item) => (
          <ClassActionMenu
            id={item.id}
            triggerVariant="ghost"
            className="shadow-0 border-1 px-2"
            triggerClassName="h-8 w-8 bg-[#f7f7f7] hover:rgba(247, 247, 247, 1) rounded-lg shadow-0"
          />
        ),
      },
    ],
    [t, statusLabels, createActions],
  )

  return (
    <div className="w-full space-y-4 bg-white">
      {/* Table Container with proper overflow handling */}
      <div className="w-full overflow-hidden">
        <div className="flex items-center gap-2.5 mb-3">
          <SearchIconInput
            searchPlaceholder={t('classes.table.searchClasses')}
            searchQuery={searchQuery}
            handleSearchChange={onSearchChange}
          />

          <FilterDropdown
            fields={filterFields}
            filterState={filterState}
            onChange={setFilterState}
          />
        </div>

        <GenericTable
          data={data}
          columns={columns}
          keyExtractor={(item) => item.id}
        />
      </div>

      {/* Pagination */}
      {pagination && pagination.total > 0 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={pagination.total}
          pageSize={pagination.limit}
          onPageChange={onPageChange}
          showPageSizeSelector={true}
        />
      )}
    </div>
  )
}
