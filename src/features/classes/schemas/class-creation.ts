import { z } from 'zod'
import i18n from '@/i18n'

const dayScheduleSchema = z.object({
  day: z.string(),
  enabled: z.boolean(),
  timeSlot: z
    .object({
      startTime: z.string(),
      endTime: z.string(),
    })
    .optional(),
})

// Factory functions that create schemas with translated messages
export const createClassCreationStep1Schema = () => z.object({
  className: z.string().min(1, i18n.t('classes.validation.classNameRequired')),
  semesterId: z.string().optional(),
  courseIds: z.array(z.string()).min(1, i18n.t('classes.validation.courseRequired')),
  hasLevels: z.boolean(),
  levelIds: z.array(z.string()).optional(),
  teacherId: z.string().min(1, i18n.t('classes.validation.teacherRequired')),
  academicSupervisorId: z.string().min(1, i18n.t('classes.validation.academicSupervisorRequired')),
  administrativeSupervisorId: z.string().min(1, i18n.t('classes.validation.administrativeSupervisorRequired')),
  notes: z.string().optional(),
}).refine((data) => {
  // If hasLevels is true, levelIds must be provided and non-empty
  if (data.hasLevels) {
    return data.levelIds && data.levelIds.length > 0
  }
  return true
}, {
  message: i18n.t('classes.validation.levelsRequired'),
  path: ['levelIds'],
})

export const createClassCreationStep2Schema = () => z.object({
  allowedGender: z.enum(['male', 'female', 'both'], {
    required_error: i18n.t('classes.validation.genderRequired'),
  }),
  maxStudents: z.number().min(1, i18n.t('classes.validation.maxStudentsMin')),
  learningMethod: z.string().min(1, i18n.t('classes.validation.learningMethodRequired')),
  ageRestrictionFrom: z.number().optional(),
  ageRestrictionTo: z.number().optional(),
  registrationStartDate: z.date().optional(),
  registrationEndDate: z.date().optional(),
  whatsAppGroupLink: z
    .string()
    .url(i18n.t('classes.validation.whatsAppLinkInvalid'))
    .optional()
    .or(z.literal('')),
  schedule: z
    .array(dayScheduleSchema)
    .refine(
      (schedule) => schedule.some((day) => day.enabled),
      i18n.t('classes.validation.scheduleRequired'),
    ),
})

// Default schemas using current language (backwards compatibility)
export const classCreationStep1Schema = createClassCreationStep1Schema()
export const classCreationStep2Schema = createClassCreationStep2Schema()

export const classCreationSchema = z.object({
  step1: classCreationStep1Schema,
  step2: classCreationStep2Schema,
})

export type ClassCreationStep1Data = z.infer<typeof classCreationStep1Schema>
export type ClassCreationStep2Data = z.infer<typeof classCreationStep2Schema>
export type ClassCreationFormData = z.infer<typeof classCreationSchema>
