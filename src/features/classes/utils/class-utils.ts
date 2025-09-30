import type { ClassDisplayData, ClassSummaryDto } from '../types'

export const mapApiStatusToDisplayStatus = (
  apiStatus: string | null,
): 'active' | 'completed' | 'inactive' => {
  if (!apiStatus) return 'inactive'

  switch (apiStatus.toLowerCase()) {
    case 'active':
      return 'active'
    case 'completed':
      return 'completed'
    case 'inactive':
    default:
      return 'inactive'
  }
}

export const formatCourseNames = (
  courses: ClassSummaryDto['courses'],
): string => {
  if (!courses || courses.length === 0) return ''

  return courses
    .filter((course) => course.courseName || (course as any).name)
    .map((course) => course.courseName || (course as any).name)
    .join(', ')
}

export const formatScheduleDays = (schedule: Array<string> | null): string => {
  if (!schedule || schedule.length === 0) return ''
  return schedule.join(', ')
}

export const formatSemester = (
  semester: ClassSummaryDto['semester'],
): string => {
  return semester.semesterName || (semester as any).name || ''
}

export const formatStudentCount = (
  currentStudents: number,
  maxStudents: number,
): string => {
  return `${currentStudents}/${maxStudents} طالب`
}

export const transformClassForDisplay = (
  apiClass: ClassSummaryDto,
): ClassDisplayData => {
  const studentCount = apiClass.studentCount ?? 0
  const maxStudents = apiClass.maxStudents ?? 0

  return {
    id: apiClass.id || '',
    section: {
      name: apiClass.className || '',
      studentCount: formatStudentCount(studentCount, maxStudents),
    },
    academicTerm: formatSemester(apiClass.semester),
    course: formatCourseNames(apiClass.courses),
    scheduleDays: formatScheduleDays(apiClass.schedule),
    status: mapApiStatusToDisplayStatus(apiClass.status),
  }
}

export const transformClassesForDisplay = (
  apiClasses: Array<ClassSummaryDto> | null | undefined,
): Array<ClassDisplayData> => {
  if (!apiClasses || !Array.isArray(apiClasses)) {
    return []
  }

  return apiClasses.filter(Boolean).map(transformClassForDisplay)
}
