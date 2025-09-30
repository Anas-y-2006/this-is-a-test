import { createFileRoute } from '@tanstack/react-router'
import { courseKeys, fetchCourseDetails } from '@/features/courses/api/courses'
import { CourseDetailsPage } from '@/features/courses/components/pages/DetailsPage'


export const Route = createFileRoute('/_dashboard/courses/$courseId')({
  loader: async ({ context, params }) => {
    const { courseId } = params

    const cachedDate = context.queryClient.getQueryData(
      courseKeys.detail(courseId),
    )

    if (cachedDate) {
      return { course: cachedDate }
    }

    const course = await context.queryClient.fetchQuery({
      queryKey: courseKeys.detail(courseId),
      queryFn: () => fetchCourseDetails(courseId),
    })

    return { course }
  },
  component: CourseDetailsPage,
})
