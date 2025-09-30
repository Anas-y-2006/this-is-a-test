import { useNavigate } from '@tanstack/react-router'
import { Loader2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Header } from '@/components/shared'
import { Container } from '@/components/shared/Container'
import { ClassActionMenu } from '../../ClassActionMenu'
import { useClassPage } from './useClassPage'
import Tabs from '@/components/ui/tabs'
import { Separator } from '@/components/ui'
import { ClassContentRenderer } from '../../ClassContentRenderer'
import { TabControls } from '../../TabControls'

export function ClassPage() {
  const navigate = useNavigate()
  const { t } = useTranslation()
  const {
    classData,
    isLoading,
    error,
    tabs,
    selectedTab,
    classId,
    searchQuery,
    setSearchQuery,
    selectedWeek,
    setSelectedWeek,
    studentActionHandlers,
  } = useClassPage()

  const renderContent = () => {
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

    if (error || !classData) {
      return (
        <Container className="max-w-6xl h-full my-4">
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <p className="text-lg font-medium text-red-600 mb-2">
                {t('classes.errors.notFound')}
              </p>
              <p className="text-sm text-muted-foreground mb-4">
                {t('classes.errors.notFoundDescription')}
              </p>
              <button
                onClick={() => navigate({ to: '/classes' })}
                className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90"
              >
                {t('classes.actions.backToList')}
              </button>
            </div>
          </div>
        </Container>
      )
    }

    return (
      <Container className="h-fit">
        <div className="w-full p-3 bg-white">
          <div className="flex justify-between items-center">
            <Tabs tabs={tabs} />
            <TabControls
              selectedTab={selectedTab}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              selectedWeek={selectedWeek}
              onWeekChange={setSelectedWeek}
            />
          </div>

          <Separator className="my-4" />

          <ClassContentRenderer
            selectedTab={selectedTab}
            classId={classId}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            studentActionHandlers={studentActionHandlers}
          />
        </div>
      </Container>
    )
  }

  return (
    <>
      <Header
        title={t('classes.title')}
        breadcrumbs={classData?.className ? [classData.className] : []}
        description={t('classes.description')}
        renderHeaderButton={() =>
          classData?.id ? (
            <ClassActionMenu
              id={classData.id}
              size="lg"
              triggerVariant="outline"
              triggerClassName="border-primary"
            />
          ) : null
        }
      />
      {renderContent()}
    </>
  )
}
