import { z } from 'zod/v4'

export const courseDtoSchema = z.object({
  courseName: z
    .string()
    .trim()
    .min(1, 'Course name is required')
    .max(255, 'Course name must not exceed 255 characters')
    .nullable(),
  description: z
    .string()
    .max(1000, 'Description must not exceed 1000 characters')
    .nullable()
    .optional(),
  categoryId: z.number().int().positive('Category is required'),
  defaultSuccessMark: z
    .number()
    .int()
    .min(0, 'Success mark must be at least 0')
    .max(100, 'Success mark must not exceed 100'),
  classesPerWeek: z
    .number()
    .int()
    .min(1, 'Classes per week must be at least 1')
    .max(7, 'Classes per week must not exceed 7'),
  backgroundImageURL: z
    .string()
    .url('Invalid URL format')
    .nullable()
    .optional(),
  isActive: z.boolean().default(true),
})

export const courseFormSchema = z.object({
  courseName: z
    .string()
    .trim()
    .min(1, 'Course name is required')
    .max(255, 'Course name must not exceed 255 characters'),
  description: z
    .string()
    .max(1000, 'Description must not exceed 1000 characters')
    .optional(),
  categoryId: z.number().int().positive('Category is required'),
  defaultSuccessMark: z
    .number()
    .int()
    .min(0, 'Success mark must be at least 0')
    .max(100, 'Success mark must not exceed 100'),
  classesPerWeek: z
    .number()
    .int()
    .min(1, 'Classes per week must be at least 1')
    .max(7, 'Classes per week must not exceed 7'),
  backgroundImageURL: z.string().url('Invalid URL format').optional(),
  isActive: z.boolean().default(true),
})

export const courseUpdateSchema = courseDtoSchema.partial().extend({
  courseName: z
    .string()
    .trim()
    .min(1, 'Course name is required')
    .max(255, 'Course name must not exceed 255 characters')
    .nullable()
    .optional(),
})

export type CourseDtoInput = z.infer<typeof courseDtoSchema>
export type CourseFormInput = z.infer<typeof courseFormSchema>
export type CourseUpdateInput = z.infer<typeof courseUpdateSchema>
