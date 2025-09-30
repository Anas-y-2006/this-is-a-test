import { Outlet } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'

export const MainLayout = () => {
  const { i18n } = useTranslation()
  const isRTL = i18n.language === 'ar'

  return (
    <div
      className="relative min-h-screen bg-[#f8f7fa] w-full "
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <Outlet />
    </div>
  )
}
