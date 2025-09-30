// Base DTO types from swagger
export interface LevelDto {
  levelName: string | null
  courseId: number
}

export interface LevelResponseDto {
  levelId: number
  levelName: string | null
  courseId: number
  createdOn: string
  modifiedOn: string | null
  deletedOn: string | null
}

// Frontend types for display and forms
export interface Level {
  id: number
  name: string
  courseId: number
  createdOn?: string
  modifiedOn?: string | null
  deletedOn?: string | null
  isEditing?: boolean
}

export interface LevelFormData {
  levelName: string
  courseId: number
}
