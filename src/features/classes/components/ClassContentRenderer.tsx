import { StudentsTable } from './tables/StudentsTable'
import { LecturesTable } from './tables/LecturesTable'
import { ExamsTable } from './tables/ExamsTable'
import { AssignmentsTable } from './tables/AssignmentsTable'
import type { Tabs, StudentActionHandlers } from '../types'

interface ClassContentRendererProps {
  selectedTab: Tabs
  classId: string
  searchQuery?: string
  onSearchChange?: (query: string) => void
  studentActionHandlers?: StudentActionHandlers
}

export const ClassContentRenderer = ({
  selectedTab,
  classId,
  searchQuery = '',
  onSearchChange = () => {},
  studentActionHandlers,
}: ClassContentRendererProps) => {
  const renderTabContent = () => {
    switch (selectedTab) {
      case 'Students':
        return (
          <StudentsTable
            classId={classId}
            searchQuery={searchQuery}
            onSearchChange={onSearchChange}
            actionHandlers={studentActionHandlers || {
              onViewDetails: () => {},
              onMoveStudent: () => {},
              onWithdrawStudent: () => {},
              onKickStudent: () => {},
              onAddAlert: () => {},
              onRemoveStudent: () => {},
            }}
          />
        )
      case 'Lectures':
        return (
          <LecturesTable
            classId={classId}
            searchQuery={searchQuery}
            onSearchChange={onSearchChange}
          />
        )
      case 'Exams':
        return (
          <ExamsTable
            classId={classId}
            searchQuery={searchQuery}
            onSearchChange={onSearchChange}
          />
        )
      case 'Assignments':
        return (
          <AssignmentsTable
            classId={classId}
            searchQuery={searchQuery}
            onSearchChange={onSearchChange}
          />
        )
    }
  }

  return <div className="w-full">{renderTabContent()}</div>
}
