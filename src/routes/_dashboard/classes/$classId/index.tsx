import { ClassPage } from '@/features/classes/components'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_dashboard/classes/$classId/')({
  component: ClassPage,
})
