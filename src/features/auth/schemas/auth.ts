import { z } from 'zod/v4'

import type { User } from './user'

export const emailSchema = z
  .string()
  .email('Invalid email format')
  .min(5, 'Email must be at least 5 characters')
  .max(255, 'Email must not exceed 255 characters')
  .transform((email) => email.toLowerCase().trim())

export const passwordSchema = z
  .string()
  .min(8, 'Password must be at least 12 characters')
  .max(72, 'Password must not exceed 72 characters')
// .regex(
//   /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/,
//   'Password must include uppercase, lowercase, number, and special character',
// );

export const LoginSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
})

export const RegisterSchema = z
  .object({
    name: z.string(),
    email: emailSchema,
    password: passwordSchema,
    termsAccepted: z.boolean().default(false),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  })

export type LoginCredentials = z.infer<typeof LoginSchema>
export type RegisterCredentials = z.infer<typeof RegisterSchema>

export interface AuthResponse {
  accessToken: string
  user: User
}
