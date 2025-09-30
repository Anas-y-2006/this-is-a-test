import { createFileRoute, Outlet } from '@tanstack/react-router'
import { ClassPageWrapper } from '@/features/classes/components/ClassPageWrapper'

export const Route = createFileRoute('/_dashboard/classes')({
  component: ClassesLayout,
})

function ClassesLayout() {
  return (
    <ClassPageWrapper>
      <Outlet />
    </ClassPageWrapper>
  )
}