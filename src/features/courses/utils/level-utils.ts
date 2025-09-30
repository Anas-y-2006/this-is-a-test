import type { Level, LevelDto, LevelResponseDto } from '../types'

export const transformLevelResponse = (
  levelResponse: LevelResponseDto,
): Level => {
  return {
    id: levelResponse.levelId,
    name: levelResponse.levelName || '',
    courseId: levelResponse.courseId,
    createdOn: levelResponse.createdOn,
    modifiedOn: levelResponse.modifiedOn,
    deletedOn: levelResponse.deletedOn,
  }
}

export const transformLevelForSubmit = (level: Partial<Level>): LevelDto => {
  return {
    levelName: level.name || null,
    courseId: level.courseId || 0,
  }
}

export const getLevelDisplayName = (
  level: Level | LevelResponseDto,
): string => {
  const name = 'levelId' in level ? level.levelName : level.name
  return name || 'Untitled Level'
}

export const validateLevelData = (level: Partial<LevelDto>): Array<string> => {
  const errors: Array<string> = []

  if (!level.levelName?.trim()) {
    errors.push('Level name is required')
  }

  if (level.levelName && level.levelName.length > 255) {
    errors.push('Level name must not exceed 255 characters')
  }

  if (!level.courseId || level.courseId <= 0) {
    errors.push('Course is required')
  }

  return errors
}

export const sortLevelsByName = (
  levels: Array<Level | LevelResponseDto>,
): Array<Level | LevelResponseDto> => {
  return levels.slice().sort((a, b) => {
    const nameA = getLevelDisplayName(a).toLowerCase()
    const nameB = getLevelDisplayName(b).toLowerCase()
    return nameA.localeCompare(nameB)
  })
}

export const groupLevelsByCourse = (
  levels: Array<Level | LevelResponseDto>,
): Record<number, Array<Level | LevelResponseDto>> => {
  return levels.reduce(
    (acc, level) => {
      const courseId = level.courseId
      if (!acc[courseId]) {
        acc[courseId] = []
      }
      acc[courseId].push(level)
      return acc
    },
    {} as Record<number, Array<Level | LevelResponseDto>>,
  )
}
