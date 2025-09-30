import { useTranslation } from 'react-i18next'
import { EmptyState } from '@/components/shared'

interface ExamsTableProps {
  classId: string
  searchQuery?: string
  onSearchChange?: (query: string) => void
}

export const ExamsTable = ({
  classId,
  searchQuery = '',
  onSearchChange = () => {},
}: ExamsTableProps) => {
  const { t } = useTranslation()

  return (
    <div className="w-full p-3 bg-white">
      <EmptyState
        title={t('classes.exams.empty.title')}
        description={t('classes.exams.empty.description')}
        icon="📝"
      />
    </div>
  )
}
