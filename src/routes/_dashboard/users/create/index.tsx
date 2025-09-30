import UsersCreationPage from '@/features/users/components/pages/UsersCreationPage'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_dashboard/users/create/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <UsersCreationPage />;
}
