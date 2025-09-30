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
import { Link, useRouter, useSearch } from '@tanstack/react-router'
import { ArrowLeft, Loader2, Mail, Shield } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod/v4'

import { useSendOTP, useVerifyOTP } from '../api'
import { AuthFormContainer } from '../components/AuthFormContainer'
import { useAuthStore } from '../stores/auth-store'
import { emailSchema } from '../types/auth'

const emailFormSchema = z.object({
  email: emailSchema,
})

const otpFormSchema = z.object({
  email: emailSchema,
  code: z.string().min(6).max(6, 'OTP must be 6 digits'),
})

type EmailFormData = z.infer<typeof emailFormSchema>
type OTPFormData = z.infer<typeof otpFormSchema>

export function OTPLoginPage() {
  const router = useRouter()
  const search = useSearch({ from: '/_auth/otp-login' })
  const { setUser, setAccessToken } = useAuthStore()
  const [step, setStep] = useState<'email' | 'otp'>(
    search.email ? 'email' : 'email',
  )
  const [email, setEmail] = useState(search.email || '')
  const [countdown, setCountdown] = useState(0)
  const otpInputRefs = useRef<Array<HTMLInputElement | null>>([])

  const { execute: sendOTP, isPending: isSendingOTP } = useSendOTP({
    onSuccess: () => {
      toast({
        title: 'OTP sent',
        description: 'Please check your email for the 6-digit code.',
      })
      setStep('otp')
      setCountdown(30) // 30 second countdown for resend
    },
    onError: (error: any) => {
      toast({
        title: 'Error',
        description: error.response?.data?.message || 'Failed to send OTP',
        variant: 'destructive',
      })
    },
  })

  const { execute: verifyOTP, isPending: isVerifyingOTP } = useVerifyOTP({
    onSuccess: (data) => {
      if (data?.accessToken) {
        setAccessToken(data.accessToken)
      }
      if (data?.user) {
        setUser(data.user)
      }

      toast({
        title: 'Sign in successful',
        description: 'Welcome back!',
      })
    },
    onError: (error: any) => {
      toast({
        title: 'Invalid OTP',
        description:
          error.response?.data?.message || 'Please enter the correct code',
        variant: 'destructive',
      })
      // Clear OTP inputs on error
      otpForm.setValue('code', '')
      if (otpInputRefs.current[0]) {
        otpInputRefs.current[0].focus()
      }
    },
  })

  const emailForm = useForm<EmailFormData>({
    resolver: zodResolver(emailFormSchema),
    defaultValues: { email: search.email || '' },
  })

  // Auto-send OTP if email is provided in search params
  useEffect(() => {
    if (search.email && email === search.email) {
      sendOTP(search.email)
    }
  }, [search.email])

  const otpForm = useForm<OTPFormData>({
    resolver: zodResolver(otpFormSchema),
    defaultValues: { email, code: '' },
  })

  // Countdown timer for resend
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000)
      return () => clearTimeout(timer)
    }
  }, [countdown])

  const handleEmailSubmit = (data: EmailFormData) => {
    setEmail(data.email)
    otpForm.setValue('email', data.email)
    sendOTP(data.email)
  }

  const handleOTPSubmit = (data: OTPFormData) => {
    verifyOTP(data)
  }

  const handleResendOTP = () => {
    if (countdown === 0) {
      sendOTP(email)
    }
  }

  const handleOTPInputChange = (value: string, index: number) => {
    const newCode = otpForm.getValues('code').split('')
    newCode[index] = value
    const updatedCode = newCode.join('')

    otpForm.setValue('code', updatedCode)

    // Auto-advance to next input
    if (value && index < 5) {
      otpInputRefs.current[index + 1]?.focus()
    }

    // Auto-submit when all 6 digits are entered
    if (updatedCode.length === 6) {
      otpForm.handleSubmit(handleOTPSubmit)()
    }
  }

  const handleOTPKeyDown = (e: React.KeyboardEvent, index: number) => {
    // Handle backspace
    if (
      e.key === 'Backspace' &&
      !otpForm.getValues('code')[index] &&
      index > 0
    ) {
      otpInputRefs.current[index - 1]?.focus()
    }

    // Handle paste
    if (e.key === 'v' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault()
      navigator.clipboard.readText().then((text) => {
        const numbers = text.replace(/\D/g, '').slice(0, 6)
        if (numbers.length === 6) {
          otpForm.setValue('code', numbers)
          // Focus last input
          otpInputRefs.current[5]?.focus()
          // Auto-submit
          setTimeout(() => otpForm.handleSubmit(handleOTPSubmit)(), 100)
        }
      })
    }
  }

  return (
    <AuthFormContainer>
      <div className="space-y-6">
        <div className="space-y-2 text-center">
          <div className="flex justify-center">
            <div className="bg-primary/10 rounded-full p-3">
              <Shield className="text-primary h-6 w-6" />
            </div>
          </div>
          <h1 className="text-xl font-semibold">Sign In with OTP</h1>
          <p className="text-muted-foreground text-sm">
            {step === 'email' &&
              'Enter your email to receive a one-time password'}
            {step === 'otp' && 'Enter the 6-digit code sent to your email'}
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
                          placeholder="m.smith@example.com"
                          className="pl-10"
                          disabled={isSendingOTP}
                          autoFocus
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" className="w-full" disabled={isSendingOTP}>
                {isSendingOTP ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Sending OTP...
                  </>
                ) : (
                  'Send OTP'
                )}
              </Button>
            </form>
          </Form>
        )}

        {step === 'otp' && (
          <div className="space-y-6">
            <div className="text-center">
              <p className="text-muted-foreground text-sm">
                Code sent to <span className="font-medium">{email}</span>
              </p>
            </div>

            <Form {...otpForm}>
              <form
                onSubmit={otpForm.handleSubmit(handleOTPSubmit)}
                className="space-y-6"
              >
                <FormField
                  control={otpForm.control}
                  name="code"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="block text-center">
                        Enter 6-digit code
                      </FormLabel>
                      <FormControl>
                        <div className="flex justify-center gap-3">
                          {[0, 1, 2, 3, 4, 5].map((index) => (
                            <Input
                              key={index}
                              ref={(el) => {
                                otpInputRefs.current[index] = el
                              }}
                              type="text"
                              inputMode="numeric"
                              pattern="[0-9]"
                              maxLength={1}
                              className="h-12 w-12 text-center text-lg font-bold"
                              value={field.value?.[index] || ''}
                              onChange={(e) =>
                                handleOTPInputChange(
                                  e.target.value.replace(/\D/g, ''),
                                  index,
                                )
                              }
                              onKeyDown={(e) => handleOTPKeyDown(e, index)}
                              disabled={isVerifyingOTP}
                            />
                          ))}
                        </div>
                      </FormControl>
                      <FormMessage />

                      <div className="text-center text-sm">
                        {countdown > 0 ? (
                          <p className="text-muted-foreground">
                            Resend code in {countdown}s
                          </p>
                        ) : (
                          <button
                            type="button"
                            className="text-primary hover:underline"
                            onClick={handleResendOTP}
                            disabled={isSendingOTP}
                          >
                            {isSendingOTP ? 'Sending...' : 'Resend code'}
                          </button>
                        )}
                      </div>
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  className="w-full"
                  disabled={
                    isVerifyingOTP || otpForm.getValues('code').length !== 6
                  }
                >
                  {isVerifyingOTP ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Verifying...
                    </>
                  ) : (
                    'Verify & Sign In'
                  )}
                </Button>
              </form>
            </Form>

            <div className="text-center">
              <p className="text-muted-foreground text-sm">
                Didn't receive the code?{' '}
                <Link to="/magic-link" className="text-primary hover:underline">
                  Try magic link instead
                </Link>
              </p>
            </div>
          </div>
        )}

        <div className="space-y-3">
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
      </div>
    </AuthFormContainer>
  )
}
