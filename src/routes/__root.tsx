import { createRootRouteWithContext } from '@tanstack/react-router'
import { NuqsAdapter } from 'nuqs/adapters/react'
import { MainLayout } from '../components/layout/MainLayout'
import type { AppRouterContext } from '@/types/types'
import { Toaster } from '@/components/ui/sonner'

export const Route = createRootRouteWithContext<AppRouterContext>()({
  component: () => (
    <>
      <NuqsAdapter>
        <MainLayout />
        <Toaster />
      </NuqsAdapter>
    </>
  ),
})
