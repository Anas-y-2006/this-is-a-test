import { createFileRoute } from '@tanstack/react-router'
import { ClassesPage } from '@/features/classes/components/pages/ClassesPage/ClassesPage'

export const Route = createFileRoute('/_dashboard/classes/')({
  component: ClassesPage,
})
