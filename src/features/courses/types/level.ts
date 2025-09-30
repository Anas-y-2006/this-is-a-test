export interface LevelResponseDto {
  levelId: number
  levelName: string | null
  courseId: number
  createdOn: string
  modifiedOn: string | null
  deletedOn: string | null
}

export interface LevelDto {
  levelName: string | null
  courseId: number
}

export interface Level {
  id: number
  name: string
  courseId: number
  createdOn?: string
  modifiedOn?: string | null
  deletedOn?: string | null
  meetings?: number
  passingMark?: number
  isEditing?: boolean
}

export interface LevelFormData {
  levelName: string
  courseId: number
}

export interface CourseLevelFormData {
  name: string
  meetings: number
  passingMark: number
}

export interface LevelBadge {
  text: string
  icon: string
}
