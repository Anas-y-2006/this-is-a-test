import { useNavigate } from '@tanstack/react-router'
import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'

type TSelectedTab = 'students' | 'admins' | 'employees' | 'trainers'

const useUsersPage = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [selectedTab, setSelectedTab] = useState<TSelectedTab>('students')
  const isLoading = false
  const error = null

  const handleCreate = () => {
    navigate({ to: '/users/create' })
  }

  const headerProps = useMemo(
    () => ({
      title: t('users.title'),
      description: t('users.description'),
      buttonText: t('users.button'),
      buttonClassName:
        'bg-[#005E751A] text-[#005E75] border border-[transparent] hover:bg-white hover:border-[#005E75]',
      onButtonClick: handleCreate,
    }),
    [t, handleCreate],
  )

  const tabs = [
    {
      label: t('users.tabs.students'),
      onClick: () => setSelectedTab('students'),
      isSelected: selectedTab === 'students',
    },
    {
      label: t('users.tabs.trainers'),
      onClick: () => {
        console.log('Navigating to trainers tab')
        setSelectedTab('trainers')
      },
      isSelected: selectedTab === 'trainers',
    },
    {
      label: t('users.tabs.employees'),
      onClick: () => setSelectedTab('employees'),
      isSelected: selectedTab === 'employees',
    },
    {
      label: t('users.tabs.admins'),
      onClick: () => setSelectedTab('admins'),
      isSelected: selectedTab === 'admins',
    },
  ]

  return { t, headerProps, isLoading, error, tabs }
}
export default useUsersPage
