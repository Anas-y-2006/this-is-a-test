import { Outlet } from '@tanstack/react-router'
import { Sidebar } from '../shared/Sidebar'

export const DashboardLayout = () => {
  return (
    <div className="relative h-screen bg-[#f8f7fa] flex flex-row">
      <Sidebar />

      <div className={`relative w-full flex-1 flex flex-col`}>
        <Outlet />
      </div>
    </div>
  )
}
