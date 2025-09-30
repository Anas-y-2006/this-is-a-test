import { z } from 'zod/v4'

export const categoryDtoSchema = z.object({
  categoryName: z
    .string()
    .trim()
    .min(1, 'Category name is required')
    .max(255, 'Category name must not exceed 255 characters')
    .nullable(),
  categoryDescription: z
    .string()
    .max(1000, 'Description must not exceed 1000 characters')
    .nullable()
    .optional(),
})

export const categoryFormSchema = z.object({
  categoryName: z
    .string()
    .trim()
    .min(1, 'Category name is required')
    .max(255, 'Category name must not exceed 255 characters'),
  categoryDescription: z
    .string()
    .max(1000, 'Description must not exceed 1000 characters')
    .optional(),
})

export const categoryUpdateSchema = categoryDtoSchema.partial().extend({
  categoryName: z
    .string()
    .trim()
    .min(1, 'Category name is required')
    .max(255, 'Category name must not exceed 255 characters')
    .nullable()
    .optional(),
})

export type CategoryDtoInput = z.infer<typeof categoryDtoSchema>
export type CategoryFormInput = z.infer<typeof categoryFormSchema>
export type CategoryUpdateInput = z.infer<typeof categoryUpdateSchema>
