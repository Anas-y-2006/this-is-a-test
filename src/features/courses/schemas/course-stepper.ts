import { z } from 'zod'

// Course Information Step Schema
export const courseInformationStepSchema = z.object({
  courseName: z
    .string()
    .min(2, 'اسم الدورة يجب أن يكون على الأقل حرفين')
    .max(100, 'اسم الدورة يجب ألا يتجاوز 100 حرف'),
  categoryId: z
    .number({ required_error: 'يرجى اختيار فئة الدورة' })
    .positive('يرجى اختيار فئة صحيحة'),
  defaultSuccessMark: z
    .number({ required_error: 'علامة النجاح مطلوبة' })
    .min(0, 'علامة النجاح يجب أن تكون 0 أو أكثر')
    .max(100, 'علامة النجاح يجب أن تكون 100 أو أقل'),
  classesPerWeek: z
    .number({ required_error: 'عدد اللقائات الأسبوعية مطلوب' })
    .min(1, 'يجب أن يكون هناك لقاء واحد على الأقل في الأسبوع')
    .max(7, 'عدد اللقائات الأسبوعية يجب ألا يتجاوز 7'),
  description: z
    .string()
    .min(10, 'وصف الدورة يجب أن يكون على الأقل 10 أحرف')
    .max(1000, 'وصف الدورة يجب ألا يتجاوز 1000 حرف'),
  backgroundImageURL: z.string().optional(),
  uploadedImageFile: z.instanceof(File).nullable().optional(),
  uploadedImagePreview: z.string().optional(),
})

// Level Schema
export const courseLevelSchema = z.object({
  name: z
    .string()
    .min(1, 'اسم المستوى مطلوب')
    .max(100, 'اسم المستوى يجب ألا يتجاوز 100 حرف'),
  meetings: z
    .number({ required_error: 'عدد اللقائات مطلوب' })
    .min(1, 'يجب أن يكون هناك لقاء واحد على الأقل')
    .max(50, 'عدد اللقائات يجب ألا يتجاوز 50'),
  passingMark: z
    .number({ required_error: 'علامة النجاح مطلوبة' })
    .min(0, 'علامة النجاح يجب أن تكون 0 أو أكثر')
    .max(100, 'علامة النجاح يجب أن تكون 100 أو أقل'),
})

// Levels Step Schema
export const levelsStepSchema = z.object({
  levels: z
    .array(
      z.object({
        id: z.string(),
        name: z.string().min(1, 'اسم المستوى مطلوب'),
        meetings: z.number().min(1, 'عدد اللقائات مطلوب'),
        passingMark: z.number().min(0).max(100, 'علامة النجاح يجب أن تكون بين 0 و 100'),
        isEditing: z.boolean().optional(),
      })
    )
    .min(1, 'يجب إضافة مستوى واحد على الأقل')
    .refine(
      (levels) => levels.filter(level => !level.isEditing).length > 0,
      'يجب إكمال إضافة مستوى واحد على الأقل'
    ),
})

// Complete Course Data Schema
export const courseDataSchema = z.object({
  courseInfo: courseInformationStepSchema,
  levels: z.array(
    z.object({
      id: z.string(),
      name: z.string().min(1),
      meetings: z.number().min(1),
      passingMark: z.number().min(0).max(100),
      isEditing: z.boolean().optional(),
    })
  ).min(1, 'يجب إضافة مستوى واحد على الأقل'),
})

// Form validation schemas for individual fields
export const courseNameSchema = z
  .string()
  .min(2, 'اسم الدورة يجب أن يكون على الأقل حرفين')
  .max(100, 'اسم الدورة يجب ألا يتجاوز 100 حرف')

export const categoryIdSchema = z
  .number({ required_error: 'يرجى اختيار فئة الدورة' })
  .positive('يرجى اختيار فئة صحيحة')

export const successMarkSchema = z
  .number({ required_error: 'علامة النجاح مطلوبة' })
  .min(0, 'علامة النجاح يجب أن تكون 0 أو أكثر')
  .max(100, 'علامة النجاح يجب أن تكون 100 أو أقل')

export const classesPerWeekSchema = z
  .number({ required_error: 'عدد اللقائات الأسبوعية مطلوب' })
  .min(1, 'يجب أن يكون هناك لقاء واحد على الأقل في الأسبوع')
  .max(7, 'عدد اللقائات الأسبوعية يجب ألا يتجاوز 7')

export const descriptionSchema = z
  .string()
  .min(10, 'وصف الدورة يجب أن يكون على الأقل 10 أحرف')
  .max(1000, 'وصف الدورة يجب ألا يتجاوز 1000 حرف')

export const levelNameSchema = z
  .string()
  .min(1, 'اسم المستوى مطلوب')
  .max(100, 'اسم المستوى يجب ألا يتجاوز 100 حرف')

export const meetingsSchema = z
  .number({ required_error: 'عدد اللقائات مطلوب' })
  .min(1, 'يجب أن يكون هناك لقاء واحد على الأقل')
  .max(50, 'عدد اللقائات يجب ألا يتجاوز 50')

export const passingMarkSchema = z
  .number({ required_error: 'علامة النجاح مطلوبة' })
  .min(0, 'علامة النجاح يجب أن تكون 0 أو أكثر')
  .max(100, 'علامة النجاح يجب أن تكون 100 أو أقل')

// Type inference from schemas
export type CourseInformationStepData = z.infer<typeof courseInformationStepSchema>
export type CourseLevelData = z.infer<typeof courseLevelSchema>
export type LevelsStepData = z.infer<typeof levelsStepSchema>
export type CourseDataValidated = z.infer<typeof courseDataSchema>