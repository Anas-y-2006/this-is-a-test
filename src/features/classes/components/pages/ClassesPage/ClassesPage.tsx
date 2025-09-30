import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useDebounceValue } from 'usehooks-ts'
import { Loader2 } from 'lucide-react'
import { useNavigate } from '@tanstack/react-router'
import { RiAddFill } from 'react-icons/ri'

import { ClassesTable } from '../../tables/ClassesTable'
import { useClasses } from '../../../api'
import { transformClassesForDisplay } from '../../../utils'
import { EmptyState, Header } from '@/components/shared'
import { Container } from '@/components/shared/Container'
import { Button } from '@/components/ui'
import { useClassesPage } from './useClassesPage'

export function ClassesPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()

  const {
    handleAddStudent,
    handleApproveGrades,
    handleCopyWhatsAppLink,
    handleDelete,
    handleEdit,
  } = useClassesPage()

  const [currentPage, setCurrentPage] = useState(1)
  const [searchQuery, setSearchQuery] = useState('')
  const [debouncedSearchQuery] = useDebounceValue(searchQuery, 300)

  const {
    data: classesResponse,
    isLoading,
    error,
  } = useClasses({
    className: debouncedSearchQuery,
    page: currentPage,
    limit: 10,
  })

  const transformedData = transformClassesForDisplay(classesResponse?.data)
  const pagination = classesResponse?.pagination

  const handleCreate = () => {
    navigate({ to: '/classes/create' })
  }

  const handleSearchChange = (query: string) => {
    setSearchQuery(query)
    setCurrentPage(1)
  }

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
  }

  const renderContent = () => {
    if (isLoading) {
      return (
        <Container className="h-full">
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <div className="text-sm text-gray-500">
                {/* {t('classes.table.states.loading')} */}
                <Loader2 className="animate-spin" />
              </div>
            </div>
          </div>
        </Container>
      )
    }

    if (error) {
      return (
        <Container className="h-fit">
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <div className="text-sm text-red-500">
                {t('classes.table.states.errorLoadingData')}
              </div>
            </div>
          </div>
        </Container>
      )
    }

    if (!transformedData || transformedData.length === 0) {
      return (
        <EmptyState
          title={t('classes.empty.title')}
          description={t('classes.empty.description')}
        />
      )
    }

    return (
      <Container className="h-fit">
        <ClassesTable
          data={transformedData}
          searchQuery={searchQuery}
          onSearchChange={handleSearchChange}
          currentPage={currentPage}
          totalPages={pagination ? Math.ceil(pagination.total / 10) : 1}
          pagination={pagination}
          onPageChange={handlePageChange}
          onEdit={handleEdit}
          onAddStudent={handleAddStudent}
          onApproveGrades={handleApproveGrades}
          onCopyWhatsAppLink={handleCopyWhatsAppLink}
          onDelete={handleDelete}
        />
      </Container>
    )
  }

  return (
    <>
      <Header
        description={t('classes.description')}
        title={t('classes.title')}
        renderHeaderButton={() => (
          <Button
            size="sm"
            onClick={handleCreate}
            className={`h-10 p-2.5 rounded-xl shadow-light-elevation-primary-primary-shadow-sm hover:cursor-pointer`}
          >
            <div className="flex text-sm items-center gap-1">
              <RiAddFill className="h-5 w-5" />
              {t('classes.button')}
            </div>
          </Button>
        )}
      />
      {renderContent()}
    </>
  )
}
