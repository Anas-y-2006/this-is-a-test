import { z } from 'zod'

const emailSchema = z
  .string()
  .min(1, 'Email is required')
  .email('Please enter a valid email address')

const passwordSchema = z
  .string()
  .min(8, 'Password must be at least 8 characters')
  .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
  .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
  .regex(/[0-9]/, 'Password must contain at least one number')
  .regex(/[^A-Za-z0-9]/, 'Password must contain at least one special character')

const recaptchaSchema = z
  .string()
  .min(1, 'Please complete the reCAPTCHA verification')

const nameSchema = z
  .string()
  .min(1, 'This field is required')
  .min(2, 'Must be at least 2 characters')
  .max(50, 'Must be less than 50 characters')
  .regex(/^[a-zA-Z\s]+$/, 'Only letters and spaces are allowed')

const phoneNumberSchema = z
  .string()
  .min(1, 'Phone number is required')
  .regex(/^[0-9+\-\s]+$/, 'Invalid phone number format')
  .min(8, 'Phone number must be at least 8 digits')
  .max(15, 'Phone number must be less than 15 digits')

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, 'Password is required'),
  recaptchaToken: recaptchaSchema,
  rememberMe: z.boolean().optional(),
})

export const registerSchema = z
  .object({
    firstName: nameSchema,
    secondName: nameSchema,
    thirdName: nameSchema,
    lastName: nameSchema,
    phoneNumberCode: z.string().min(1, 'Please select a country code'),
    phoneNumber: phoneNumberSchema,
    genderId: z.string().min(1, 'Please select your gender'),
    email: emailSchema,
    educationalLevelId: z.string().min(1, 'Please select your education level'),
    countryId: z.string().min(1, 'Please select your country'),
    cityId: z.string().min(1, 'Please select your city'),
    languageId: z.string().min(1, 'Please select your language'),
    birthDate: z
      .string()
      .min(1, 'Date of birth is required')
      .refine((date) => {
        const today = new Date()
        const birthDate = new Date(date)
        const age = today.getFullYear() - birthDate.getFullYear()
        return age >= 13 && age <= 120
      }, 'You must be between 13 and 120 years old'),
    password: passwordSchema,
    confirmPassword: z.string().min(1, 'Please confirm your password'),
    recaptchaToken: recaptchaSchema,
    acceptTerms: z
      .boolean()
      .refine(
        (val) => val === true,
        'You must accept the terms and conditions',
      ),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  })

export const forgotPasswordSchema = z.object({
  email: emailSchema,
  recaptchaToken: recaptchaSchema,
})

export const resetPasswordSchema = z
  .object({
    token: z.string().min(1, 'Reset token is required'),
    password: passwordSchema,
    confirmPassword: z.string().min(1, 'Please confirm your password'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  })

export const confirmEmailSchema = z.object({
  token: z.string().min(1, 'Confirmation token is required'),
})

export const resendEmailSchema = z.object({
  email: emailSchema,
  recaptchaToken: recaptchaSchema,
})

export type LoginFormData = z.infer<typeof loginSchema>
export type RegisterFormData = z.infer<typeof registerSchema>
export type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>
export type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>
export type ConfirmEmailFormData = z.infer<typeof confirmEmailSchema>
export type ResendEmailFormData = z.infer<typeof resendEmailSchema>
