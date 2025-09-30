import { useLoaderData, useParams } from '@tanstack/react-router'
import { useCourseDetails } from '../../hooks/useCourseDetails'
import { CourseHeader } from '../Header'
import { CourseLevels } from '../Levels'
import { Card, CardContent } from '@/components/ui'

export const CourseDetailsPage = () => {
  // const { courseId } = useParams({ from: '/courses/$courseId' })
  // let { course: prefetchedCourse } = useLoaderData({
  //   from: '/courses/$courseId',
  // })

  // const {
  //   data: course = (prefetchedCourse = { category: 'test' }),
  //   isLoading,
  //   isError,
  //   error,
  // } = useCourseDetails(courseId)

  // if (isLoading) return <div>Loading...</div>
  // if (isError) return <div>Error: {error.message}</div>

  return (
    <Card className="flex flex-col w-full h-full items-end gap-6 p-6 bg-white rounded-[20px]">
      <CardContent className="p-0 w-full">
        <CourseHeader category="القران الكريم" />
        <div className="w-full mt-6">
          <CourseLevels />
        </div>
      </CardContent>
    </Card>
  )
}
