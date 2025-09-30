import { createFileRoute } from '@tanstack/react-router'
import UsersPage from '@/features/users/components/pages/UsersPage'

export const Route = createFileRoute('/_dashboard/users/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <UsersPage />
}
