import type { CourseData } from '../types/course'

export const initialCourseCreationData: CourseData = {
  courseInfo: {
    courseName: '',
    categoryId: 0,
    defaultSuccessMark: 60,
    classesPerWeek: 1,
    description: '',
    backgroundImageURL: undefined,
    uploadedImageFile: null,
    uploadedImagePreview: undefined,
  },
  levels: [],
}