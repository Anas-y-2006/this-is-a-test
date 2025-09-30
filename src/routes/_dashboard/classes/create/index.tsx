import { createFileRoute } from '@tanstack/react-router'
import { ClassCreationPage } from '@/features/classes/components'

export const Route = createFileRoute('/_dashboard/classes/create/')({
  component: ClassCreationPage,
})
