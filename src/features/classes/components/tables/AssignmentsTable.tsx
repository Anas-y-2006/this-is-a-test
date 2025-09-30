import { useTranslation } from 'react-i18next'
import { EmptyState } from '@/components/shared'

interface AssignmentsTableProps {
  classId: string
  searchQuery?: string
  onSearchChange?: (query: string) => void
}

export const AssignmentsTable = ({
  classId,
  searchQuery = '',
  onSearchChange = () => {},
}: AssignmentsTableProps) => {
  const { t } = useTranslation()

  return (
    <div className="w-full p-3 bg-white">
      <EmptyState
        title={t('classes.assignments.empty.title')}
        description={t('classes.assignments.empty.description')}
        icon="📚"
      />
    </div>
  )
}