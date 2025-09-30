import { createFileRoute } from '@tanstack/react-router'
import { ClassEditPage } from '@/features/classes/components/pages/ClassEditPage'

export const Route = createFileRoute('/_dashboard/classes/$classId/edit/')({
  component: ClassEditPage,
})