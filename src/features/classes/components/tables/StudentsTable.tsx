import { useTranslation } from 'react-i18next'
import { useState, useMemo } from 'react'
import { MoreHorizontal, ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react'
import { useClassStudents } from '../../api'
import { GenericTable } from '@/components/shared/GenericTable'
import { Pagination } from '@/components/shared/Pagination'
import { StudentStatusBadge } from '../StudentStatusBadge'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  Button,
} from '@/components/ui'
import type { TableColumn } from '@/components/shared/GenericTableOld'
import type {
  ClassStudentsListResponseDto,
  EnrolledStudentListItemDto,
  StudentDisplayData,
  StudentActionHandlers,
  StudentsTableFilters,
  StudentsSortConfig,
} from '../../types'
import { t } from 'i18next'

interface StudentsTableProps {
  classId: string
  searchQuery?: string
  onSearchChange?: (query: string) => void
  actionHandlers: StudentActionHandlers
}

const calculateStatus = (
  student: EnrolledStudentListItemDto,
): StudentDisplayData['status'] => {
  const alertCount = student.alertCount || 0
  const absenceCount = student.absenceCount || 0

  if (alertCount >= 3 || absenceCount >= 5) return 'bad'
  if (alertCount >= 2 || absenceCount >= 3) return 'warning'
  return 'good'
}

const transformStudentsToDisplayData = (
  students: EnrolledStudentListItemDto[],
): StudentDisplayData[] => {
  return students.map((student) => ({
    id: student.studentInfo?.id || '',
    studentName: student.studentInfo?.nameAr || student.studentInfo?.name || '',
    course: student.course?.nameAr || student.course?.name || '',
    overallMark: student.overallMark,
    absenceCount: student.absenceCount || 0,
    alertCount: student.alertCount || 0,
    status: calculateStatus(student),
    enrollmentId: student.id || undefined,
  }))
}

export const StudentsTable = ({
  classId,
  searchQuery = '',
  onSearchChange = () => {},
  actionHandlers,
}: StudentsTableProps) => {
  const { t } = useTranslation()
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [sortConfig, setSortConfig] = useState<StudentsSortConfig>({
    sortBy: null,
    sortOrder: 'asc',
  })

  const filters: StudentsTableFilters = useMemo(
    () => ({
      StudentName: searchQuery || undefined,
      SortBy: sortConfig.sortBy || undefined,
      SortOrder: sortConfig.sortOrder,
      Page: currentPage,
      Limit: pageSize,
    }),
    [searchQuery, sortConfig, currentPage, pageSize],
  )

  const {
    data: studentsResponse,
    isLoading,
    error,
  } = useClassStudents(classId, filters)

  const handleSort = (key: StudentsSortConfig['sortBy']) => {
    if (!key) return

    setSortConfig((prev: StudentsSortConfig) => ({
      sortBy: key,
      sortOrder:
        prev.sortBy === key && prev.sortOrder === 'asc' ? 'desc' : 'asc',
    }))
  }

  const getSortIcon = (key: StudentsSortConfig['sortBy']) => {
    if (sortConfig.sortBy !== key) {
      return <ArrowUpDown className="h-4 w-4 text-muted-foreground" />
    }
    return sortConfig.sortOrder === 'asc' ? (
      <ArrowUp className="h-4 w-4" />
    ) : (
      <ArrowDown className="h-4 w-4" />
    )
  }

  const studentsData = useMemo(() => {
    if (!studentsResponse?.data) return []
    return transformStudentsToDisplayData(studentsResponse.data)
  }, [studentsResponse])

  const columns: Array<TableColumn<StudentDisplayData>> = [
    {
      key: 'studentName',
      header: t('classes.students.table.columns.studentName'),
      filterable: false,
      render: (student) => (
        <div className="text-sm text-neutral-900  truncate w-full">
          {student.studentName}
        </div>
      ),
    },
    {
      key: 'course',
      header: t('classes.students.table.columns.course'),
      filterable: false,
      render: (student) => (
        <div className="text-sm text-neutral-900  truncate w-full">
          {student.course}
        </div>
      ),
    },
    {
      key: 'overallMark',
      header: t('classes.students.table.columns.overallMark'),
      filterable: false,
      render: (student) => (
        <div className="text-sm text-neutral-900  truncate w-full">
          {student.overallMark !== null
            ? `${student.overallMark}%`
            : t('classes.students.table.noMark')}
        </div>
      ),
    },
    {
      key: 'absenceCount',
      header: t('classes.students.table.columns.absenceCount'),
      filterable: false,
      render: (student) => (
        <div className="text-sm text-neutral-900  truncate w-full">
          {student.absenceCount}
        </div>
      ),
    },
    {
      key: 'alertCount',
      header: t('classes.students.table.columns.alertCount'),
      filterable: false,
      render: (student) => (
        <div className="text-sm text-neutral-900  truncate w-full">
          {student.alertCount}
        </div>
      ),
    },
    {
      key: 'status',
      header: t('classes.students.table.columns.status'),
      filterable: false,
      render: (student) => <StudentStatusBadge status={student.status} />,
    },
    {
      key: 'actions',
      header: t('classes.students.table.columns.actions'),
      filterable: false,
      render: (student) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem
              onClick={() =>
                actionHandlers.onViewDetails(student.id, student.enrollmentId)
              }
            >
              {t('classes.students.actions.viewDetails')}
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() =>
                actionHandlers.onMoveStudent(student.id, student.enrollmentId)
              }
            >
              {t('classes.students.actions.moveStudent')}
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() =>
                actionHandlers.onWithdrawStudent(
                  student.id,
                  student.enrollmentId,
                )
              }
            >
              {t('classes.students.actions.withdrawStudent')}
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() =>
                actionHandlers.onKickStudent(student.id, student.enrollmentId)
              }
            >
              {t('classes.students.actions.kickStudent')}
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() =>
                actionHandlers.onAddAlert(student.id, student.enrollmentId)
              }
            >
              {t('classes.students.actions.addAlert')}
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() =>
                actionHandlers.onRemoveStudent(student.id, student.enrollmentId)
              }
              className="text-red-600 focus:text-red-600"
            >
              {t('classes.students.actions.removeStudent')}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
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

  if (error || !studentsResponse) {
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

  if (studentsData.length === 0) {
    return (
      <div className="w-full p-3 bg-white">
        <div className="flex flex-col items-center justify-center h-64 space-y-3">
          <div className="text-lg font-medium text-neutral-900">
            {t('classes.students.table.empty.title')}
          </div>
          <div className="text-sm text-muted-foreground text-center max-w-md">
            {t('classes.students.table.empty.description')}
          </div>
        </div>
      </div>
    )
  }

  const totalPages = Math.ceil(
    (studentsResponse?.pagination.total || 0) / pageSize,
  )
  const totalItems = studentsResponse?.pagination.total || 0

  return (
    <div className="w-full space-y-4 bg-white">
      <div className="w-full overflow-hidden">
        <GenericTable
          data={studentsData}
          columns={columns}
          keyExtractor={(student) => student.id}
        />
      </div>

      {totalItems > pageSize && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={totalItems}
          pageSize={pageSize}
          onPageChange={setCurrentPage}
          showPageSizeSelector={true}
          onPageSizeChange={setPageSize}
        />
      )}
    </div>
  )
}
