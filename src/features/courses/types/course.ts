export interface CourseResponseDto {
  courseId: number
  courseName: string | null
  description: string | null
  categoryId: number
  defaultSuccessMark: number
  classesPerWeek: number
  backgroundImageURL: string | null
  isActive: boolean
  createdOn: string
  modifiedOn: string
}

export interface CourseDto {
  courseName: string | null
  description: string | null
  categoryId: number
  defaultSuccessMark: number
  classesPerWeek: number
  backgroundImageURL: string | null
  isActive: boolean
}

export interface Course {
  id: number
  name: string
  description: string | null
  categoryId: number
  defaultSuccessMark: number
  classesPerWeek: number
  backgroundImageURL: string | null
  isActive: boolean
  createdOn?: string
  modifiedOn?: string
}

export interface CourseFormData {
  courseName: string
  description?: string
  categoryId: number
  defaultSuccessMark: number
  classesPerWeek: number
  backgroundImageURL?: string
  isActive: boolean
}

// Stepper-specific course data structure
export interface CourseData {
  courseInfo: {
    courseName: string
    categoryId: number | string
    defaultSuccessMark: number
    classesPerWeek: number
    description: string
    backgroundImageURL?: string
    uploadedImageFile?: File | null
    uploadedImagePreview?: string
  }
  levels: Array<CourseLevelData>
}

// Level data for course creation stepper
export interface CourseLevelData {
  id: string // temporary ID for UI purposes
  name: string
  meetings: number
  passingMark: number
  isEditing?: boolean
}

// Form data for level creation/editing within course stepper
export interface CourseLevelFormData {
  name: string
  meetings: number
  passingMark: number
}

// Legacy Level interface (keep for backward compatibility)
export interface Level {
  id: string
  name: string
  weeklyMeeting: number
  passingMark: number
  isEditing?: boolean
}

export interface LevelFormData {
  name: string
  meetings: number
  passingMark: number
}

// Initial data for course creation stepper
export interface CourseCreationInitialData extends CourseData {
  courseInfo: {
    courseName: ''
    categoryId: 0
    defaultSuccessMark: 60
    classesPerWeek: 1
    description: ''
    backgroundImageURL?: undefined
    uploadedImageFile?: null
    uploadedImagePreview?: undefined
  }
  levels: []
}
