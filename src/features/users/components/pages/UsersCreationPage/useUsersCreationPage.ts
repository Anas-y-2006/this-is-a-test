import { useTranslation } from 'react-i18next'

const useUsersCreationPage = () => {
  const { t } = useTranslation()
  const breadcrumbs = [
    t('users.breadcrumb.users'),
    t('users.breadcrumb.createUser'),
  ]
  return { breadcrumbs }
}

export default useUsersCreationPage
