export interface SemesterSummaryDto {
  id: string | null
  semesterName: string | null
  startDate: string | null
  endDate: string | null
}

export interface CourseSummaryDto {
  id: string | null
  courseName: string | null
  description: string | null
}

export interface LevelSummaryDto {
  id: string | null
  levelName: string | null
  weeklyMeetings: number
  passingMark: number
}

export interface TeacherSummaryDto {
  id: string | null
  fullName: string | null
  email: string | null
  phoneNumber: string | null
}

export interface TeacherDetailDto {
  id: string | null
  fullName: string | null
  email: string | null
  phoneNumber: string | null
  profilePictureUrl: string | null
}

export interface ClassSummaryDto {
  id: string | null
  className: string | null
  courses: Array<CourseSummaryDto> | null
  semester: SemesterSummaryDto
  teacher: TeacherSummaryDto
  academicSupervisor: TeacherSummaryDto
  administrativeSupervisor: TeacherSummaryDto
  studentCount?: number
  maxStudents?: number
  schedule: Array<string> | null
  status: string | null
}

export interface ScheduleItemDto {
  day: string
  startTime: string
  endTime: string
}

export interface ClassDetailResponseDto {
  id: string | null
  className: string | null
  semester: SemesterSummaryDto
  courses: Array<CourseSummaryDto> | null
  levels: Array<LevelSummaryDto> | null
  teacher: TeacherDetailDto
  academicSupervisor: TeacherDetailDto
  administrativeSupervisor: TeacherDetailDto
  maxStudents: number
  currentStudents: number
  allowedGender: string | null
  learningMethod: string | null
  whatsAppGroupLink: string | null
  ageRestrictionFrom: number | null
  ageRestrictionTo: number | null
  schedule: Array<string | ScheduleItemDto> | null
  status: string | null
  createdAt: string | null
  updatedAt: string | null
}

export interface PaginationResponseDto {
  total: number
  page: number
  limit: number
}

export interface ClassListResponseDto {
  data: Array<ClassSummaryDto> | null
  pagination: PaginationResponseDto
}

export interface ScheduleRequestDto {
  day: string
  startTime: string
  endTime: string
}

export interface CreateClassRequestDto {
  className: string
  semesterId?: string | null
  courseIds: Array<string>
  levelIds?: Array<string> | null
  teacherId: string
  academicSupervisorId?: string | null
  administrativeSupervisorId?: string | null
  maxStudents?: number
  ageRestrictionFrom?: number | null
  ageRestrictionTo?: number | null
  allowedGender: string
  learningMethod: string
  whatsAppGroupLink?: string | null
  notes?: string | null
  registrationStartDate?: string | null
  registrationEndDate?: string | null
  schedule: Array<ScheduleRequestDto>
}

// Input type for frontend forms (accepts strings or objects)
export interface CreateClassInputDto {
  className: string
  semesterId?: string | null
  courseIds: Array<string>
  levelIds?: Array<string> | null
  teacherId: string
  academicSupervisorId?: string | null
  administrativeSupervisorId?: string | null
  maxStudents?: number
  ageRestrictionFrom?: number | null
  ageRestrictionTo?: number | null
  allowedGender: string
  learningMethod: string
  whatsAppGroupLink?: string | null
  notes?: string | null
  registrationStartDate?: string | null
  registrationEndDate?: string | null
  schedule: Array<string | ScheduleRequestDto>
}

export interface UpdateClassRequestDto {
  className: string
  semesterId?: string | null
  teacherId?: string | null
  academicSupervisorId?: string | null
  administrativeSupervisorId?: string | null
  maxStudents?: number
  ageRestrictionFrom?: number | null
  ageRestrictionTo?: number | null
  allowedGender?: string | null
  learningMethod?: string | null
  whatsAppGroupLink?: string | null
  schedule?: Array<ScheduleRequestDto> | null
}

export interface WhatsAppLinkResponseDto {
  whatsAppLink: string | null
}

// Filter interfaces
export interface ClassFilters {
  className?: string
  teacherId?: number
  courseId?: number
  semesterId?: number
  status?: string
  languageId?: number
  page?: number
  limit?: number
}

export type ClassStatus = 'Active' | 'Inactive' | 'Completed'

export interface ClassDisplayData {
  id: string
  section: {
    name: string
    studentCount: string
  }
  academicTerm: string
  course: string
  scheduleDays: string
  status: 'active' | 'completed' | 'inactive'
}

export interface SemesterOptionDto {
  id: string
  name: string
  startDate: string | null
  endDate: string | null
}

export interface CourseOptionDto {
  id: string
  name: string
}

export interface TeacherOptionDto {
  id: string
  name: string
  email: string | null
}

export interface LevelOptionDto {
  id: string
  name: string
  courseId: string
}

export interface SemesterSummaryExtendedDto {
  id: string | null
  name: string | null
  nameAr: string | null
  startDate: string | null
  endDate: string | null
}

export interface CourseSummaryExtendedDto {
  id: string | null
  name: string | null
}

export interface TeacherSummaryExtendedDto {
  id: string | null
  name: string | null
}

export interface LevelSummaryExtendedDto {
  id: string | null
  name: string | null
  nameAr: string | null
}

// List response DTOs
export interface SemesterListResponseDto {
  data: Array<SemesterSummaryExtendedDto> | null
  total: number
}

export interface CourseListResponseDto {
  data: Array<CourseSummaryExtendedDto> | null
  total: number
}

export interface TeacherListResponseDto {
  data: Array<TeacherSummaryExtendedDto> | null
  total: number
}

export interface CourseLevelsResponseDto {
  id: string | null
  name: string | null
  levels: Array<LevelSummaryExtendedDto> | null
}

// Filter interfaces for API calls
export interface SemesterFilters {
  semesterName?: string
  language?: string
  limit?: number
}

export interface CourseFilters {
  courseName?: string
  limit?: number
}

export interface TeacherFilters {
  teacherName?: string
  language?: string
  limit?: number
}

export interface CourseLevelsFilters {
  courseId?: number
  limit?: number
}

export interface OptionDto {
  value: string
  label: string
}

export interface StudentInfoDto {
  id: string | null
  name: string | null
  nameAr: string | null
  studentNumber: string | null
}

export interface EnrolledStudentListItemDto {
  id: string | null
  studentInfo: StudentInfoDto | null
  course: CourseSummaryDto | null
  overallMark: number
  absenceCount: number
  alertCount: number
}

export interface ClassInfoDto {
  id: string | null
  className: string | null
}

export interface ClassStudentsListResponseDto {
  data: Array<EnrolledStudentListItemDto> | null
  pagination: PaginationResponseDto
  classInfo: ClassInfoDto
}

export interface ClassStudentsFilters {
  StudentName?: string
  SortBy?: string
  SortOrder?: string
  Page?: number
  Limit?: number
}

export interface AddStudentToClassRequestDto {
  studentId: number
  courseId: number
  levelId: number
}

export interface MoveStudentRequestDto {
  targetClassId: number
}
