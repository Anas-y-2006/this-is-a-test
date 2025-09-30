export const COURSES_ENDPOINTS = {
  // Course endpoints
  COURSES: '/Course',
  COURSE_BY_ID: (id: number) => `/Course/${id}`,
  ACTIVE_COURSES: '/Course/active',
  COURSES_BY_CATEGORY: (categoryId: number) => `/Course/category/${categoryId}`,

  // Category endpoints
  CATEGORIES: '/Category',
  CATEGORY_BY_ID: (id: number) => `/Category/${id}`,

  // Level endpoints
  LEVELS: '/Level',
  LEVEL_BY_ID: (id: number) => `/Level/${id}`,
  LEVELS_BY_COURSE: (courseId: number) => `/Level/course/${courseId}`,

  // Attachment endpoints
  ATTACHMENTS: '/Attachment',
  ATTACHMENT_BY_ID: (id: number) => `/Attachment/${id}`,
  ATTACHMENTS_BY_ENTITY: (entity: string, parentId: number) => `/Attachment/entity/${entity}/${parentId}`,
} as const
