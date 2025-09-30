export interface DaySchedule {
  day: string
  enabled: boolean
  timeSlot?: {
    startTime: string
    endTime: string
  }
}

export interface ClassCreationData {
  // Step 1: Basic Information
  className: string
  semesterId?: string
  courseIds: Array<string>
  hasLevels: boolean
  levelIds?: Array<string>
  teacherId: string
  academicSupervisorId?: string
  administrativeSupervisorId?: string
  notes?: string

  // Step 2: Settings & Schedule
  allowedGender: 'male' | 'female' | 'both'
  maxStudents: number
  learningMethod: string
  ageRestrictionFrom?: number
  ageRestrictionTo?: number
  registrationStartDate?: Date
  registrationEndDate?: Date
  whatsAppGroupLink?: string
  schedule: Array<DaySchedule>
}

export interface ClassCreationStepData {
  step1: {
    className: string
    semesterId?: string
    courseIds: Array<string>
    hasLevels: boolean
    levelIds?: Array<string>
    teacherId: string
    academicSupervisorId?: string
    administrativeSupervisorId?: string
    notes?: string
  }
  step2: {
    allowedGender: 'male' | 'female' | 'both'
    maxStudents: number
    learningMethod: string
    ageRestrictionFrom?: number
    ageRestrictionTo?: number
    registrationStartDate?: Date
    registrationEndDate?: Date
    whatsAppGroupLink?: string
    schedule: Array<DaySchedule>
  }
}
