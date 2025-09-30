import { useParams } from '@tanstack/react-router'
import { useClass } from '../../../api'
import { useClassPageContext } from '../../../contexts/ClassPageContext'
import { useMemo, useState, useEffect } from 'react'
import type { Tabs } from '@/features/classes/types'
import { useTranslation } from 'react-i18next'

export function useClassPage() {
  const { classId } = useParams({ from: '/_dashboard/classes/$classId/' })
  const context = useClassPageContext()
  const [selectedTab, setSelectedTab] = useState<Tabs>('Lectures')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedWeek, setSelectedWeek] = useState('الاسبوع الاول')
  const { t } = useTranslation()

  const {
    data: classData,
    isLoading,
    error,
  } = useClass(classId, { enabled: !!classId })

  // Create action handlers with the current class data
  const actions = {
    handleEdit: () => context.handleEdit(classId),
    handleAddStudent: () => context.handleAddStudent(classId),
    handleApproveGrades: () => context.handleApproveGrades(classId),
    handleCopyWhatsAppLink: () => context.handleCopyWhatsAppLink(classId),
    handleDelete: () => context.handleDelete(classId),
  }

  // Student action handlers
  const studentActionHandlers = {
    onViewDetails: (studentId: string, enrollmentId?: string) => {
      console.log('View details for student:', studentId, 'enrollment:', enrollmentId)
    },
    onMoveStudent: (studentId: string, enrollmentId?: string) => {
      context.handleMoveStudent(classId, studentId, enrollmentId)
    },
    onWithdrawStudent: (studentId: string, enrollmentId?: string) => {
      console.log('Withdraw student:', studentId, 'enrollment:', enrollmentId)
    },
    onKickStudent: (studentId: string, enrollmentId?: string) => {
      console.log('Kick student:', studentId, 'enrollment:', enrollmentId)
    },
    onAddAlert: (studentId: string, enrollmentId?: string) => {
      console.log('Add alert for student:', studentId, 'enrollment:', enrollmentId)
    },
    onRemoveStudent: (studentId: string, enrollmentId?: string) => {
      console.log('Remove student:', studentId, 'enrollment:', enrollmentId)
    },
  }

  // Reset search when tab changes
  useEffect(() => {
    setSearchQuery('')
  }, [selectedTab])

  const tabs = useMemo(
    () => [
      {
        label: t('classes.tabs.lectures'),
        onClick: () => setSelectedTab('Lectures'),
        isSelected: selectedTab === 'Lectures',
      },
      {
        label: t('classes.tabs.students'),
        onClick: () => setSelectedTab('Students'),
        isSelected: selectedTab === 'Students',
      },
      {
        label: t('classes.tabs.exams'),
        onClick: () => setSelectedTab('Exams'),
        isSelected: selectedTab === 'Exams',
      },
      {
        label: t('classes.tabs.assignments'),
        onClick: () => setSelectedTab('Assignments'),
        isSelected: selectedTab === 'Assignments',
      },
    ],
    [t, selectedTab],
  )

  return {
    // Class data
    classData,
    isLoading,
    error,
    classId,
    selectedTab,
    setSelectedTab,
    searchQuery,
    setSearchQuery,
    selectedWeek,
    setSelectedWeek,

    actions,
    tabs,
    studentActionHandlers,

    // Context values
    ...context,
  }
}
