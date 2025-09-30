import { createFileRoute } from '@tanstack/react-router'
import { CoursesPage } from '@/features/courses/components/pages/CoursesPage/CoursesPage'

export const Route = createFileRoute('/_dashboard/courses/')({
  component: CoursesPage,
})
