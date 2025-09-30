import { z } from 'zod/v4'

export const createClassSchema = z.object({
  className: z
    .string()
    .trim()
    .min(1, 'Class name is required')
    .max(200, 'Class name must not exceed 200 characters'),
  semesterId: z.string().nullish(),
  courseIds: z.array(z.string()).min(1, 'At least one course is required'),
  levelIds: z.array(z.string()).optional(),
  teacherId: z.string().trim().min(1, 'Teacher is required'),
  academicSupervisorId: z.string().trim().nullish(),
  administrativeSupervisorId: z.string().trim().nullish(),
  maxStudents: z
    .number()
    .int()
    .min(1, 'Max students must be at least 1')
    .max(2147483647, 'Max students exceeds limit')
    .optional(),
  ageRestrictionFrom: z
    .number()
    .int()
    .min(0, 'Age restriction must be at least 0')
    .nullish(),
  ageRestrictionTo: z
    .number()
    .int()
    .min(0, 'Age restriction must be at least 0')
    .nullish(),
  allowedGender: z.string().min(1, 'Allowed gender is required'),
  learningMethod: z.string().min(1, 'Learning method is required'),
  whatsAppGroupLink: z.string().url('Invalid WhatsApp link format').nullish(),
  schedule: z.array(z.string()).min(1, 'At least one schedule day is required'),
})

export const updateClassSchema = z.object({
  className: z
    .string()
    .trim()
    .min(1, 'Class name is required')
    .max(200, 'Class name must not exceed 200 characters'),
  semesterId: z.string().nullish(),
  teacherId: z.string().trim().nullish(),
  academicSupervisorId: z.string().trim().nullish(),
  administrativeSupervisorId: z.string().trim().nullish(),
  maxStudents: z
    .number()
    .int()
    .min(1, 'Max students must be at least 1')
    .optional(),
  ageRestrictionFrom: z
    .number()
    .int()
    .min(0, 'Age restriction must be at least 0')
    .nullish(),
  ageRestrictionTo: z
    .number()
    .int()
    .min(0, 'Age restriction must be at least 0')
    .nullish(),
  allowedGender: z.string().nullish(),
  learningMethod: z.string().nullish(),
  whatsAppGroupLink: z.string().url('Invalid WhatsApp link format').nullish(),
  schedule: z.array(z.string()).nullish(),
})

export const classFiltersSchema = z.object({
  className: z.string().optional(),
  teacherId: z.number().int().optional(),
  courseId: z.number().int().optional(),
  semesterId: z.number().int().optional(),
  status: z.string().optional(),
  languageId: z.number().int().optional(),
  page: z.number().int().min(1).optional(),
  limit: z.number().int().min(1).max(100).optional(),
})

// Add age restriction validation
export const createClassSchemaWithValidation = createClassSchema.refine(
  (data) => {
    if (data.ageRestrictionFrom && data.ageRestrictionTo) {
      return data.ageRestrictionFrom <= data.ageRestrictionTo
    }
    return true
  },
  {
    message:
      'Age restriction from must be less than or equal to age restriction to',
    path: ['ageRestrictionTo'],
  },
)

export const updateClassSchemaWithValidation = updateClassSchema.refine(
  (data) => {
    if (data.ageRestrictionFrom && data.ageRestrictionTo) {
      return data.ageRestrictionFrom <= data.ageRestrictionTo
    }
    return true
  },
  {
    message:
      'Age restriction from must be less than or equal to age restriction to',
    path: ['ageRestrictionTo'],
  },
)

export type CreateClassInput = z.infer<typeof createClassSchema>
export type UpdateClassInput = z.infer<typeof updateClassSchema>
export type ClassFiltersInput = z.infer<typeof classFiltersSchema>
