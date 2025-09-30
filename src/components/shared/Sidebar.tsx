import { Link } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'
import { ArrowLeft } from '../icons'
import { Separator } from '../ui'
import { sidebarItems } from '@/constants'

export const Sidebar = () => {
  const { t } = useTranslation()

  return (
    <div className="flex flex-col h-full min-w-[272px] max-w-[272px] border-l box-border">
      {/* Header */}
      <div className="flex items-center min-h-[88px] flex-row justify-start gap-3 w-full px-3 py-3 box-border bg-white border-b ">
        <img className="w-10 h-10 object-cover" alt="Logo" src="/logo.svg" />

        <div className="flex flex-col gap-1 ">
          <p className="text-foreground text-sm font-medium">
            {t('sidebar.title')}
          </p>
          <p className="text-muted-foreground text-xs font-normal">
            {t('sidebar.description')}
          </p>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex flex-col w-full items-center justify-between px-3 pt-6 flex-1 bg-white">
        <div className="flex flex-col items-start w-full gap-2">
          {sidebarItems.map((item, index) => {
            return (
              <Link
                key={index}
                to={item.path}
                activeProps={{
                  className: 'bg-[#2f2b3d0f] rounded-md',
                }}
                inactiveProps={{
                  className: 'hover:bg-accent rounded-md',
                }}
                className={`flex items-center gap-2 px-3 py-2 w-full transition-colors`}
              >
                {({ isActive }) => (
                  <>
                    <item.icon
                      className={
                        isActive ? 'fill-primary' : 'text-muted-foreground'
                      }
                    />
                    <div className="flex-1 text-sm">{t(item.title)}</div>
                  </>
                )}
              </Link>
            )
          })}
        </div>

        {/* User profile */}
        <div className="flex flex-col w-ful min-h-[88px] p-3 justify-center w-full ">
          <Separator className="w-[232px]" />
          <div className="flex items-center h-[64px] w-[248px] gap-3 p-3">
            <div className="w-[40px] h-[40px] rounded-[500px] bg-[url(../avatar.png)] bg-cover bg-center" />
            <div className="flex-1 gap-1 flex flex-col">
              <p className="text-primary text-sm font-bold">أحمد سليم</p>
              <p className="text-primary/60 text-xs font-normal">
                example@gmail.com
              </p>
            </div>
            <ArrowLeft />
          </div>
        </div>
      </div>
    </div>
  )
}
