import type { Course, CourseDto, CourseResponseDto } from '../types'

export const transformCourseResponse = (
  courseResponse: CourseResponseDto,
): Course => {
  return {
    id: courseResponse.courseId,
    name: courseResponse.courseName || '',
    description: courseResponse.description,
    categoryId: courseResponse.categoryId,
    defaultSuccessMark: courseResponse.defaultSuccessMark,
    classesPerWeek: courseResponse.classesPerWeek,
    backgroundImageURL: courseResponse.backgroundImageURL,
    isActive: courseResponse.isActive,
    createdOn: courseResponse.createdOn,
    modifiedOn: courseResponse.modifiedOn,
  }
}

export const transformCourseForSubmit = (
  course: Partial<Course>,
): CourseDto => {
  return {
    courseName: course.name || null,
    description: course.description || null,
    categoryId: course.categoryId || 0,
    defaultSuccessMark: course.defaultSuccessMark || 0,
    classesPerWeek: course.classesPerWeek || 1,
    backgroundImageURL: course.backgroundImageURL || null,
    isActive: course.isActive ?? true,
  }
}

export const getCourseDisplayName = (
  course: Course | CourseResponseDto,
): string => {
  const name = 'courseId' in course ? course.courseName : course.name
  return name || 'Untitled Course'
}

export const getCourseStatus = (
  course: Course | CourseResponseDto,
): 'active' | 'inactive' => {
  return course.isActive ? 'active' : 'inactive'
}

export const formatCourseDetails = (
  course: Course | CourseResponseDto,
): string => {
  const name = getCourseDisplayName(course)
  const classes = course.classesPerWeek
  const mark = course.defaultSuccessMark

  return `${name} - ${classes} classes/week, ${mark}% success mark`
}

export const validateCourseData = (course: Partial<CourseDto>): Array<string> => {
  const errors: Array<string> = []

  if (!course.courseName?.trim()) {
    errors.push('Course name is required')
  }

  if (!course.categoryId || course.categoryId <= 0) {
    errors.push('Category is required')
  }

  if (
    course.defaultSuccessMark !== undefined &&
    (course.defaultSuccessMark < 0 || course.defaultSuccessMark > 100)
  ) {
    errors.push('Success mark must be between 0 and 100')
  }

  if (
    course.classesPerWeek !== undefined &&
    (course.classesPerWeek < 1 || course.classesPerWeek > 7)
  ) {
    errors.push('Classes per week must be between 1 and 7')
  }

  return errors
}
