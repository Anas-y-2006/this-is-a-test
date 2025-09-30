import { Outlet } from '@tanstack/react-router'

import { AuthBackground } from './AuthBackground'

export const AuthLayout = () => {
  return (
    <>
      <AuthBackground />
      <div className="relative flex min-h-screen w-full justify-center">
        <Outlet />
      </div>
    </>
  )
}
