import { Header } from '@/components/shared'
import { Container } from '@/components/shared/Container'
import ErrorScreen from '@/components/shared/ErrorScreen'
import LoadingScreen from '@/components/shared/LoadingScreen'
import Tabs from '@/components/ui/tabs'
import { useCallback } from 'react'
import { Input } from '@/components/ui'
import Divider from '@/components/shared/Divider'
import useUsersPage from './useUsersPage'

const UsersPage = () => {
  const { t, headerProps, isLoading, error, tabs } = useUsersPage()
  const renderContent = useCallback(() => {
    if (isLoading) {
      return <LoadingScreen />
    }
    if (error) {
      return <ErrorScreen />
    }
    return (
      <Container className="h-fit">
        <div className="w-full space-y-3 p-3 bg-white">
          <div className="flex justify-between items-center">
            <Tabs tabs={tabs} />
            <Input placeholder={t('users.search')} className="max-w-[240px]" />
          </div>
          <Divider />
          <div>
            {/* Table or content for the selected tab goes here */}
            Content for the selected tab
          </div>
        </div>
      </Container>
    )
  }, [isLoading, error, tabs, t])
  return (
    <>
      <Header {...headerProps} />
      {renderContent()}
    </>
  )
}

export default UsersPage
