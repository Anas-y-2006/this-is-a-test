import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_dashboard/classes/$classId/exams/$examId/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_dashboard/classes/$classId/$examId/"!</div>
}
