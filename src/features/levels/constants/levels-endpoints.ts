export const LEVELS_ENDPOINTS = {
  // Level endpoints
  LEVELS: '/api/Level',
  LEVEL_BY_ID: (id: number) => `/api/Level/${id}`,
  LEVELS_BY_COURSE: (courseId: number) => `/api/Level/course/${courseId}`,
} as const
