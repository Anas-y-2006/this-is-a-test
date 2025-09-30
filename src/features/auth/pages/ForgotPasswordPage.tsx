import { zodResolver } from '@hookform/resolvers/zod'
import {
  Button,
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Input,
} from '@shared/components/ui'
import { toast } from '@shared/hooks/use-toast'
import { Link, useRouter } from '@tanstack/react-router'
import { ArrowLeft, KeyRound, Loader2, Mail } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod/v4'

import {
  useForgotPassword,
  useResetPasswordWithCode,
  useVerifyResetCode,
} from '../api'
import { AuthFormContainer } from '../components/AuthFormContainer'
import { emailSchema } from '../types/auth'

const forgotPasswordSchema = z.object({
  email: emailSchema,
})

const resetCodeSchema = z.object({
  email: emailSchema,
  code: z.string().min(6).max(6, 'Reset code must be 6 digits'),
})

const newPasswordSchema = z
  .object({
    email: emailSchema,
    code: z.string().min(6).max(6, 'Reset code must be 6 digits'),
    password: z.string().min(8, 'Password must be at least 8 characters'),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  })

type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>
type ResetCodeFormData = z.infer<typeof resetCodeSchema>
type NewPasswordFormData = z.infer<typeof newPasswordSchema>

export function ForgotPasswordPage() {
  const router = useRouter()
  const [step, setStep] = useState<'email' | 'code' | 'newPassword'>('email')
  const [email, setEmail] = useState('')

  const { execute: sendResetCode, isPending: isSendingCode } =
    useForgotPassword({
      onSuccess: () => {
        toast({
          title: 'Reset code sent',
          description: 'Please check your email for the reset code.',
        })
        setStep('code')
      },
      onError: (error: any) => {
        toast({
          title: 'Error',
          description:
            error.response?.data?.message || 'Failed to send reset code',
          variant: 'destructive',
        })
      },
    })

  const { execute: verifyResetCode, isPending: isVerifyingCode } =
    useVerifyResetCode({
      onSuccess: () => {
        toast({
          title: 'Code verified',
          description: 'Please enter your new password.',
        })
        setStep('newPassword')
      },
      onError: (error: any) => {
        toast({
          title: 'Invalid code',
          description:
            error.response?.data?.message ||
            'Please enter the correct reset code.',
          variant: 'destructive',
        })
      },
    })

  const { execute: resetPassword, isPending: isResettingPassword } =
    useResetPasswordWithCode({
      onSuccess: () => {
        toast({
          title: 'Password updated',
          description: 'You can now sign in with your new password.',
        })
        router.navigate({ to: '/sign-in' })
      },
      onError: (error: any) => {
        toast({
          title: 'Error',
          description:
            error.response?.data?.message || 'Failed to reset password',
          variant: 'destructive',
        })
      },
    })

  const emailForm = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: '' },
  })

  const codeForm = useForm<ResetCodeFormData>({
    resolver: zodResolver(resetCodeSchema),
    defaultValues: { email, code: '' },
  })

  const passwordForm = useForm<NewPasswordFormData>({
    resolver: zodResolver(newPasswordSchema),
    defaultValues: { email, code: '', password: '', confirmPassword: '' },
  })

  const handleEmailSubmit = (data: ForgotPasswordFormData) => {
    setEmail(data.email)
    sendResetCode(data.email)
  }

  const handleCodeSubmit = (data: ResetCodeFormData) => {
    verifyResetCode(data)
  }

  const handlePasswordSubmit = (data: NewPasswordFormData) => {
    resetPassword(data)
  }

  return (
    <AuthFormContainer>
      <div className="space-y-6">
        <div className="space-y-2 text-center">
          <h1 className="text-xl font-semibold">Reset Password</h1>
          <p className="text-muted-foreground text-sm">
            {step === 'email' && 'Enter your email to receive a reset code'}
            {step === 'code' && 'Enter the code sent to your email'}
            {step === 'newPassword' && 'Create a new password for your account'}
          </p>
        </div>

        {step === 'email' && (
          <Form {...emailForm}>
            <form
              onSubmit={emailForm.handleSubmit(handleEmailSubmit)}
              className="space-y-6"
            >
              <FormField
                control={emailForm.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Mail className="text-muted-foreground absolute left-3 top-3 h-4 w-4" />
                        <Input
                          {...field}
                          type="email"
                          className="pl-10"
                          disabled={isSendingCode}
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" className="w-full" disabled={isSendingCode}>
                {isSendingCode ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Sending code...
                  </>
                ) : (
                  'Send Reset Code'
                )}
              </Button>
            </form>
          </Form>
        )}

        {step === 'code' && (
          <Form {...codeForm}>
            <form
              onSubmit={codeForm.handleSubmit(handleCodeSubmit)}
              className="space-y-6"
            >
              <FormField
                control={codeForm.control}
                name="code"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Reset Code</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        type="text"
                        placeholder="Enter 6-digit code"
                        className="text-center text-lg tracking-widest"
                        maxLength={6}
                        disabled={isVerifyingCode}
                      />
                    </FormControl>
                    <FormMessage />
                    <p className="text-muted-foreground text-center text-sm">
                      Didn&apos;t receive the code?{' '}
                      <button
                        type="button"
                        className="text-primary hover:underline"
                        onClick={() => {
                          codeForm.reset()
                          setStep('email')
                        }}
                        disabled={isVerifyingCode}
                      >
                        Try again
                      </button>
                    </p>
                  </FormItem>
                )}
              />

              <Button
                type="submit"
                className="w-full"
                disabled={isVerifyingCode}
              >
                {isVerifyingCode ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Verifying...
                  </>
                ) : (
                  'Verify Code'
                )}
              </Button>
            </form>
          </Form>
        )}

        {step === 'newPassword' && (
          <Form {...passwordForm}>
            <form
              onSubmit={passwordForm.handleSubmit(handlePasswordSubmit)}
              className="space-y-6"
            >
              <div className="space-y-4">
                <FormField
                  control={passwordForm.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>New Password</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <KeyRound className="text-muted-foreground absolute left-3 top-3 h-4 w-4" />
                          <Input
                            {...field}
                            type="password"
                            className="pl-10"
                            disabled={isResettingPassword}
                          />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={passwordForm.control}
                  name="confirmPassword"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Confirm Password</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <KeyRound className="text-muted-foreground absolute left-3 top-3 h-4 w-4" />
                          <Input
                            {...field}
                            type="password"
                            className="pl-10"
                            disabled={isResettingPassword}
                          />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <Button
                type="submit"
                className="w-full"
                disabled={isResettingPassword}
              >
                {isResettingPassword ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Updating password...
                  </>
                ) : (
                  'Update Password'
                )}
              </Button>
            </form>
          </Form>
        )}

        <div className="text-center">
          <Link
            to="/sign-in"
            className="text-primary inline-flex items-center text-sm hover:underline"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Sign In
          </Link>
        </div>
      </div>
    </AuthFormContainer>
  )
}
