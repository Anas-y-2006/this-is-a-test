import { zodResolver } from '@hookform/resolvers/zod'
import {
  Button,
  Checkbox,
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Input,
} from '@shared/components/ui'
import { toast } from '@shared/hooks/use-toast'
import { Link, useRouter  } from '@tanstack/react-router'
import { Loader2 } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { FaGoogle } from 'react-icons/fa'

import { useGoogleLogin, useRegister } from '../api'
import { useSendMagicLink } from '../api/useMagicLink'
import { AuthMethodsSeparator } from '../components'
import { AuthFormContainer } from '../components/AuthFormContainer'
import { RegisterSchema } from '../types'
import type { z } from 'zod/v4'

export function SignUpPage() {
  const { registerAsync, isPending: isLoading } = useRegister({
    onSuccess: () => {
      toast({
        title: 'Account created',
        description: 'Please check your email for verification',
      })
    },
    onError: (error) => {
      const errorData = error.response?.data as any
      const errorCode = errorData?.code

      switch (errorCode) {
        case 'AUTH_EMAIL_ALREADY_EXISTS':
          toast({
            title: 'Email Already Registered',
            description:
              'An account with this email already exists. Try signing in instead.',
            variant: 'destructive',
          })
          break
        case 'AUTH_WEAK_PASSWORD':
          toast({
            title: 'Password Too Weak',
            description:
              errorData?.message ||
              'Please use a stronger password with at least 8 characters.',
            variant: 'destructive',
          })
          break
        case 'AUTH_INVALID_EMAIL_FORMAT':
          toast({
            title: 'Invalid Email',
            description: 'Please enter a valid email address.',
            variant: 'destructive',
          })
          break
        case 'AUTH_TERMS_NOT_ACCEPTED':
          toast({
            title: 'Terms Required',
            description:
              'You must accept the terms and conditions to create an account.',
            variant: 'destructive',
          })
          break
        case 'AUTH_TOO_MANY_REGISTRATION_ATTEMPTS':
          toast({
            title: 'Too Many Attempts',
            description:
              'Too many registration attempts. Please wait before trying again.',
            variant: 'destructive',
          })
          break
        default:
          if (error.response?.status === 400) {
            toast({
              title: 'Registration Error',
              description:
                errorData?.message || 'Please check your input and try again.',
              variant: 'destructive',
            })
          } else {
            toast({
              title: 'Registration Failed',
              description:
                errorData?.message ||
                'An unexpected error occurred. Please try again later.',
              variant: 'destructive',
            })
          }
      }
    },
  })

  const router = useRouter()

  const form = useForm<z.infer<typeof RegisterSchema>>({
    resolver: zodResolver(RegisterSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      termsAccepted: false,
    },
  })

  const onSubmit = async (data: z.infer<typeof RegisterSchema>) => {
    await registerAsync(
      {
        name: data.name,
        email: data.email,
        password: data.password,
        termsAccepted: data.termsAccepted,
      },
      {
        onSuccess: () => {
          toast({
            title: 'Account created',
            description: 'Please check your email for verification',
          })

          router.navigate({
            to: '/confirm-email',
            search: { email: data.email },
          })
        },
        onError: (error) => {
          const errorData = error.response?.data as any
          const errorCode = errorData?.code

          switch (errorCode) {
            case 'AUTH_EMAIL_ALREADY_EXISTS':
              toast({
                title: 'Email Already Registered',
                description:
                  'An account with this email already exists. Try signing in instead.',
                variant: 'destructive',
              })
              // Optionally redirect to sign-in page after a delay
              setTimeout(() => {
                router.navigate({
                  to: '/sign-in',
                  search: { email: data.email },
                })
              }, 2000)
              break
            default:
              if (error.response?.status === 400) {
                toast({
                  title: 'Registration Error',
                  description:
                    errorData?.message ||
                    'Please check your input and try again.',
                  variant: 'destructive',
                })
              } else {
                toast({
                  title: 'Registration Failed',
                  description:
                    errorData?.message ||
                    'An unexpected error occurred. Please try again later.',
                  variant: 'destructive',
                })
              }
          }
        },
      },
    )
  }

  const { loginWithGoogleAsync } = useGoogleLogin({
    onSuccess: () => {
      toast({
        title: 'Redirecting to Google',
        description: 'Please complete the authentication process.',
      })
    },
    customErrorHandling: true,
  })

  const { execute: sendMagicLink, isPending: isSendingMagicLink } =
    useSendMagicLink({
      onSuccess: () => {
        toast({
          title: 'Account created with magic link',
          description: 'Check your email for the magic link to complete setup.',
        })
        router.navigate({
          to: '/magic-link',
          search: { email: form.getValues('email') },
        })
      },
      onError: (error) => {
        toast({
          title: 'Error',
          description:
            (error.response?.data as any)?.message ||
            'Failed to create account with magic link',
          variant: 'destructive',
        })
      },
      customErrorHandling: true,
    })

  const handleSocialSignUp = async (provider: 'Google') => {
    switch (provider) {
      case 'Google':
        try {
          await loginWithGoogleAsync(window.location.origin + '/')
        } catch (error: any) {
          toast({
            title: 'Authentication Error',
            description:
              (error).response?.data?.message ||
              'Failed to authenticate with Google',
            variant: 'destructive',
          })
        }
        break
    }
  }

  const handleMagicLinkSignUp = () => {
    const email = form.getValues('email')
    if (!email) {
      toast({
        title: 'Email required',
        description:
          'Please enter your email address to sign up with magic link.',
        variant: 'destructive',
      })
      return
    }
    sendMagicLink(email)
  }

  return (
    <AuthFormContainer showTerms>
      <div className="space-y-6">
        <div className="space-y-2">
          <h1 className="text-center text-xl font-semibold">
            Create your MyKuroot account
          </h1>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex justify-between">
                    <span>Name</span>
                  </FormLabel>
                  <FormControl>
                    <Input
                      id="name"
                      type="text"
                      value={field.value}
                      onChange={field.onChange}
                      required
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex justify-between">
                    <span>Email</span>
                  </FormLabel>
                  <FormControl>
                    <Input
                      id="email"
                      type="email"
                      value={field.value}
                      onChange={field.onChange}
                      required
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex justify-between">
                    <span>Password</span>
                  </FormLabel>
                  <FormControl>
                    <Input
                      id="password"
                      type="password"
                      value={field.value}
                      onChange={field.onChange}
                      required
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="confirmPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex justify-between">
                    <span>Confirm Password</span>
                  </FormLabel>
                  <FormControl>
                    <Input
                      id="confirmPassword"
                      type="password"
                      placeholder="********"
                      value={field.value}
                      onChange={field.onChange}
                      required
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="termsAccepted"
              render={({ field }) => (
                <FormItem className="mr flex items-center gap-2">
                  <FormControl>
                    <Checkbox
                      id="terms"
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  </FormControl>

                  <FormLabel className="!mt-0">
                    I agree to the{' '}
                    {/* <Link to="/terms" className="text-primary hover:underline">
                    Terms and Conditions
                  </Link> */}
                  </FormLabel>

                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? (
                <>
                  Creating account...
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                </>
              ) : (
                'Create account'
              )}
            </Button>
          </form>
        </Form>

        <AuthMethodsSeparator />

        <div className="space-y-3">
          <Button
            variant="outline"
            className="w-full"
            onClick={() => handleSocialSignUp('Google')}
            disabled={isLoading}
          >
            <FaGoogle className="mr-2 h-4 w-4" />
            Continue with Google
          </Button>

          <Button
            variant="outline"
            className="w-full"
            onClick={handleMagicLinkSignUp}
            disabled={isLoading || isSendingMagicLink}
          >
            {isSendingMagicLink ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Creating account...
              </>
            ) : (
              'Sign up with Magic Link'
            )}
          </Button>
        </div>

        <div className="text-center text-sm">
          <p className="text-muted-foreground">
            Already have an account?{' '}
            <Link to="/sign-in" className="text-primary hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </AuthFormContainer>
  )
}
