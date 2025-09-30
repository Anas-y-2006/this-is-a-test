import { z } from 'zod/v4'

export const levelDtoSchema = z.object({
  levelName: z
    .string()
    .trim()
    .min(1, 'Level name is required')
    .max(255, 'Level name must not exceed 255 characters')
    .nullable(),
  courseId: z.number().int().positive('Course is required'),
})

export const levelFormSchema = z.object({
  levelName: z
    .string()
    .trim()
    .min(1, 'Level name is required')
    .max(255, 'Level name must not exceed 255 characters'),
  courseId: z.number().int().positive('Course is required'),
})

export const courseLevelFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'Level name is required')
    .max(255, 'Level name must not exceed 255 characters'),
  meetings: z
    .number()
    .int()
    .min(1, 'Meetings must be at least 1')
    .max(7, 'Meetings must not exceed 7'),
  passingMark: z
    .number()
    .int()
    .min(0, 'Passing mark must be at least 0')
    .max(100, 'Passing mark must not exceed 100'),
})

export const levelUpdateSchema = levelDtoSchema.partial().extend({
  levelName: z
    .string()
    .trim()
    .min(1, 'Level name is required')
    .max(255, 'Level name must not exceed 255 characters')
    .nullable()
    .optional(),
})

export type LevelDtoInput = z.infer<typeof levelDtoSchema>
export type LevelFormInput = z.infer<typeof levelFormSchema>
export type CourseLevelFormInput = z.infer<typeof courseLevelFormSchema>
export type LevelUpdateInput = z.infer<typeof levelUpdateSchema>
