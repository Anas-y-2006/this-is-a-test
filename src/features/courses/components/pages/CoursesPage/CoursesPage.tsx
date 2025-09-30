import { Loader2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { RiAddFill } from 'react-icons/ri'

import { Header, EmptyState } from '@/components/shared'
import { Container } from '@/components/shared/Container'
import { Button } from '@/components/ui'
import { Separator } from '@/components/ui'
import Tabs from '@/components/ui/tabs'

import { useCoursesPage } from './useCoursesPage'
import { CoursesTable } from '../../tables/CoursesTable'
import { CategoriesTable } from '../../tables/CategoriesTable'
import { CoursePageWrapper } from '../../CoursePageWrapper'
import { CourseTabControls } from '../../CourseTabControls'

function CoursesPageContent() {
  const { t } = useTranslation()

  const {
    selectedTab,
    tabs,
    searchQuery,
    setSearchQuery,
    filterState,
    setFilterState,
    coursesData,
    categoriesData,
    isLoading,
    error,
    handleCreateCourse,
    handleCreateCategory,
  } = useCoursesPage()

  const handleCreate = () => {
    if (selectedTab === 'courses') {
      handleCreateCourse()
    } else {
      handleCreateCategory()
    }
  }

  const getCreateButtonText = () => {
    return selectedTab === 'courses'
      ? t('courses.button')
      : t('courses.categories.button')
  }

  const renderTabContent = () => {
    if (isLoading) {
      return (
        <Container className="max-w-6xl h-full my-4">
          <div className="flex items-center justify-center h-64">
            <div className="flex flex-col items-center gap-4">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <p className="text-sm text-muted-foreground">
                {t('common.loading')}...
              </p>
            </div>
          </div>
        </Container>
      )
    }

    if (error) {
      return (
        <Container className="max-w-6xl h-full my-4">
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <p className="text-lg font-medium text-red-600 mb-2">
                {t('courses.errors.loadingError')}
              </p>
              <p className="text-sm text-muted-foreground mb-4">
                {t('courses.errors.loadingErrorDescription')}
              </p>
            </div>
          </div>
        </Container>
      )
    }

    const currentData = selectedTab === 'courses' ? coursesData : categoriesData

    if (!currentData || currentData.length === 0) {
      const emptyTitle =
        selectedTab === 'courses'
          ? t('courses.empty.title')
          : t('courses.categories.empty.title')

      const emptyDescription =
        selectedTab === 'courses'
          ? t('courses.empty.description')
          : t('courses.categories.empty.description')

      return <EmptyState title={emptyTitle} description={emptyDescription} />
    }

    return (
      <Container className="h-fit">
        {selectedTab === 'courses' ? (
          <CoursesTable
            data={coursesData}
            isLoading={isLoading}
          />
        ) : (
          <CategoriesTable
            data={categoriesData}
            isLoading={isLoading}
          />
        )}
      </Container>
    )
  }

  return (
    <>
      <Header
        description={t('courses.description')}
        title={t('courses.title')}
        renderHeaderButton={() => (
          <Button
            size="sm"
            onClick={handleCreate}
            className="h-10 p-2.5 rounded-xl shadow-light-elevation-primary-primary-shadow-sm hover:cursor-pointer"
          >
            <div className="flex text-sm items-center gap-1">
              <RiAddFill className="h-5 w-5" />
              {getCreateButtonText()}
            </div>
          </Button>
        )}
      />

      <Container className="h-fit">
        <div className="w-full p-3 bg-white">
          <div className="flex justify-between items-center">
            <Tabs tabs={tabs} />
            <CourseTabControls
              selectedTab={selectedTab}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              filterState={filterState}
              onFilterChange={setFilterState}
            />
          </div>

          <Separator className="my-4" />

          {renderTabContent()}
        </div>
      </Container>
    </>
  )
}

export function CoursesPage() {
  return (
    <CoursePageWrapper>
      <CoursesPageContent />
    </CoursePageWrapper>
  )
}
