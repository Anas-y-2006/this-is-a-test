export interface User {
  id: string
  email: string
  firstName: string
  secondName: string
  thirdName: string
  lastName: string
  phoneNumberCode: string
  phoneNumber: string
  genderId: string
  educationalLevelId: string
  countryId: string
  cityId: string
  languageId: string
  birthDate: string
  isEmailVerified: boolean
  avatar?: string
  createdAt: string
  updatedAt: string
}

export interface AuthTokens {
  accessToken: string
  refreshToken: string
  expiresIn: number
}

// Form Types
export interface LoginFormData {
  email: string
  password: string
  recaptchaToken: string
  rememberMe?: boolean
}

export interface RegisterFormData {
  firstName: string
  secondName: string
  thirdName: string
  lastName: string
  phoneNumberCode: string
  phoneNumber: string
  genderId: string
  email: string
  educationalLevelId: string
  countryId: string
  cityId: string
  languageId: string
  birthDate: string
  password: string
  confirmPassword: string
  recaptchaToken: string
  acceptTerms: boolean
}

export interface ForgotPasswordFormData {
  email: string
  recaptchaToken: string
}

export interface ResetPasswordFormData {
  token: string
  password: string
  confirmPassword: string
}

export interface ConfirmEmailFormData {
  token: string
}

export interface ResendEmailFormData {
  email: string
  recaptchaToken: string
}

// Dropdown Options Types
export interface CountryOption {
  value: string
  label: string
  code: string
  phoneCode: string
}

export interface CityOption {
  value: string
  label: string
  countryId: string
}

export interface GenderOption {
  value: string
  label: string
}

export interface EducationOption {
  value: string
  label: string
}

export interface LanguageOption {
  value: string
  label: string
}

export interface AuthResponse {
  user: User
  tokens: AuthTokens
  message: string
}

export interface MessageResponse {
  message: string
  success: boolean
}

export interface ApiError {
  message: string
  field?: string
  code?: string
}
