import { createFileRoute } from '@tanstack/react-router'
import { CourseCreationPage } from '@/features/courses/components/pages/CourseCreationPage'


export const Route = createFileRoute('/_dashboard/courses/create/')({
  component: CourseCreationPage,
})
