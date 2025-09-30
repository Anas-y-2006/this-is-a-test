export const CLASSES_ENDPOINTS = {
  GET_ALL_CLASSES: '/v2/Class/GetAllClassesWithFilters',
  GET_CLASS_BY_ID: (id: string) => `/v2/Class/GetClassById/${id}`,
  CREATE_CLASS: '/v2/Class/CreateClass',
  UPDATE_CLASS: (id: string) => `/v2/Class/UpdateClass/${id}`,
  DELETE_CLASS: (id: string) => `/v2/Class/SoftDeleteClass/${id}`,

  GET_WHATSAPP_LINK: (id: string) => `/v2/Class/${id}/whatsapp-link`,

  GET_CLASS_STUDENTS: (classId: string) => `/v2/Class/${classId}/students`,
  ADD_STUDENT_TO_CLASS: (classId: string) => `/v2/Class/${classId}/students`,
  MOVE_STUDENT: (classId: string, enrollmentId: string) =>
    `/v2/Class/${classId}/students/${enrollmentId}/move`,
  WITHDRAW_STUDENT: (classId: string, enrollmentId: string) =>
    `/v2/Class/${classId}/students/${enrollmentId}/withdraw`,
  KICK_STUDENT: (classId: string, enrollmentId: string) =>
    `/v2/Class/${classId}/students/${enrollmentId}/kick`,
  GET_STUDENT: (classId: string, enrollmentId: string) =>
    `/v2/Class/${classId}/students/${enrollmentId}`,
  CREATE_STUDENT_ALERT: (classId: string, enrollmentId: string) =>
    `/v2/Class/${classId}/students/${enrollmentId}/alerts`,

  LIST_SEMESTERS: '/v2/Class/ListSemesters',
  LIST_COURSES: '/v2/Class/ListCourses',
  GET_COURSE_LEVELS: '/v2/Class/GetCourseLevels',
  LIST_TEACHERS: '/v2/Class/ListTeachers',

  GET_CLASS_LECTURES: (classId: string) => `/classes/${classId}/lectures`,
  GET_CLASS_EXAMS: (classId: string) => `/classes/${classId}/exams`,
  GET_CLASS_ASSIGNMENTS: (classId: string) =>
    `/v2/classes/${classId}/assignments`,
} as const
