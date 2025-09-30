import type { StepperConfig } from '@/components/shared/stepper/types/type'
import type { ClassCreationData, DaySchedule } from '../types'
import { createStepperStore } from '@/components/shared/stepper/hooks/createStepperStore'

const DAYS_OF_WEEK = [
  'saturday',
  'sunday',
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
]

const initialSchedule: Array<DaySchedule> = DAYS_OF_WEEK.map((day) => ({
  day,
  enabled: false,
}))

export const initialClassCreationData: ClassCreationData = {
  // Step 1: Basic Information
  className: '',
  semesterId: '',
  courseIds: [],
  hasLevels: false,
  teacherId: '',
  academicSupervisorId: '',
  administrativeSupervisorId: '',
  notes: '',

  // Step 2: Settings & Schedule
  allowedGender: 'both',
  maxStudents: 50,
  learningMethod: '',
  ageRestrictionFrom: undefined,
  ageRestrictionTo: undefined,
  registrationStartDate: undefined,
  registrationEndDate: undefined,
  whatsAppGroupLink: '',
  schedule: initialSchedule,
}

export const createClassCreationStore = (
  config: Omit<StepperConfig<ClassCreationData>, 'initialData'>,
) => {
  return createStepperStore<ClassCreationData>({
    ...config,
    initialData: initialClassCreationData,
    persistKey: 'class-creation-stepper',
  })
}
