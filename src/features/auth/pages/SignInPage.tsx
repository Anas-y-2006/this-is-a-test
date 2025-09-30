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
import { Loader2 } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { FaGoogle } from 'react-icons/fa'
import { useMediaQuery } from 'usehooks-ts'
import { z } from 'zod/v4'

import { useGoogleLogin, useLogin } from '../api'
import { AuthFormContainer } from '../components/AuthFormContainer'
import { AuthMethodsSeparator } from '../components/AuthMethodsSeparator'

const formSchema = z.object({
  email: z
    .string()
    .min(1, 'Email address is required')
    .email('Please enter a valid email address'),
  password: z
    .string()
    .min(1, 'Password is required')
    .min(8, 'Password must be at least 8 characters long'),
})

export function SignInPage() {
  const { isPending: isLoading, loginAsync } = useLogin({
    onSuccess: () => {
      toast({
        title: 'Login successful',
        description: 'Welcome back!',
      })
    },
    onError: (error) => {
      const errorData = error.response?.data as any
      const errorCode = errorData?.code

      switch (errorCode) {
        case 'AUTH_EMAIL_NOT_VERIFIED':
          // This is handled by useLogin hook's redirect logic
          break
        case 'AUTH_INVALID_CREDENTIALS':
          toast({
            title: 'Login Failed',
            description:
              'Invalid email or password. Please check your credentials and try again.',
            variant: 'destructive',
          })
          break
        case 'AUTH_USER_NOT_FOUND':
          toast({
            title: 'Account Not Found',
            description:
              'No account found with this email address. Would you like to sign up?',
            variant: 'destructive',
          })
          break
        case 'AUTH_ACCOUNT_LOCKED':
          toast({
            title: 'Account Locked',
            description:
              'Your account has been temporarily locked due to too many failed login attempts. Please try again later or reset your password.',
            variant: 'destructive',
          })
          break
        case 'AUTH_TOO_MANY_LOGIN_ATTEMPTS':
          toast({
            title: 'Too Many Attempts',
            description:
              'Too many login attempts. Please wait before trying again or use a different sign-in method.',
            variant: 'destructive',
          })
          break
        default:
          if (error.response?.status === 401) {
            toast({
              title: 'Login Failed',
              description:
                'Invalid email or password. Please check your credentials and try again.',
              variant: 'destructive',
            })
          } else {
            toast({
              title: 'Login Error',
              description:
                errorData?.message ||
                'An unexpected error occurred. Please try again later.',
              variant: 'destructive',
            })
          }
      }
    },
  })

  const { loginWithGoogleAsync } = useGoogleLogin({
    onSuccess: () => {
      toast({
        title: 'Redirecting to Google',
        description: 'Please complete the authentication process.',
      })
    },
    customErrorHandling: true,
  })

  const isMobile = useMediaQuery('(max-width: 768px)')
  const router = useRouter()

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  })

  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    await loginAsync({
      email: data.email,
      password: data.password,
    })
  }

  const handleSocialSignIn = async (provider: 'Google') => {
    switch (provider) {
      case 'Google':
        try {
          await loginWithGoogleAsync(window.location.origin + '/')
        } catch (error: any) {
          const errorData = error.response?.data
          const errorCode = errorData?.code

          switch (errorCode) {
            case 'AUTH_OAUTH_CODE_INVALID':
              toast({
                title: 'Google Authentication Failed',
                description:
                  'Invalid authorization from Google. Please try signing in again.',
                variant: 'destructive',
              })
              break
            case 'AUTH_GOOGLE_TOKEN_FAILED':
              toast({
                title: 'Google Sign-In Error',
                description:
                  'Failed to get authentication tokens from Google. Please try again.',
                variant: 'destructive',
              })
              break
            case 'AUTH_GOOGLE_USER_INFO_FAILED':
              toast({
                title: 'Google Account Error',
                description:
                  'Failed to retrieve your account information from Google. Please try again.',
                variant: 'destructive',
              })
              break
            default:
              toast({
                title: 'Google Sign-In Failed',
                description:
                  errorData?.message ||
                  'Failed to authenticate with Google. Please try again.',
                variant: 'destructive',
              })
          }
        }
        break
    }
  }

  const handleMagicLink = () => {
    const email = form.getValues('email')
    router.navigate({
      to: '/magic-link',
      search: email ? { email } : {},
    })
  }

  const handleSendOTP = () => {
    const email = form.getValues('email')
    router.navigate({
      to: '/otp-login',
      search: email ? { email } : {},
    })
  }

  return (
    <AuthFormContainer>
      <div className="space-y-6">
        <div className="space-y-2">
          <h1 className="text-center text-xl font-semibold">
            Login to your account
          </h1>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input
                      id="email"
                      type="email"
                      autoFocus={!isMobile}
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
                    <span>Password</span>{' '}
                    <Link
                      to="/reset-password"
                      className="text-primary text-sm hover:underline"
                      search={{ from: router.state.location.pathname }}
                    >
                      Forgot password?
                    </Link>
                  </FormLabel>
                  <FormControl>
                    <Input
                      id="password"
                      type="password"
                      value={field.value}
                      onChange={field.onChange}
                      autoFocus={!isMobile}
                      required
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button
              type="submit"
              size="lg"
              className="w-full"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Signing in...
                </>
              ) : (
                'Sign in'
              )}
            </Button>
          </form>
        </Form>

        <AuthMethodsSeparator />

        <div className="space-y-3">
          <Button
            variant="outline"
            className="w-full"
            size="lg"
            onClick={() => handleSocialSignIn('Google')}
            disabled={isLoading}
          >
            <FaGoogle className="mr-2 h-4 w-4" />
            Continue with Google
          </Button>

          <div className="grid grid-cols-2 gap-2">
            <Button
              variant="outline"
              className="w-full"
              size="sm"
              onClick={handleMagicLink}
              disabled={isLoading}
            >
              Magic Link
            </Button>

            <Button
              variant="outline"
              className="w-full"
              size="sm"
              onClick={handleSendOTP}
              disabled={isLoading}
            >
              Send OTP
            </Button>
          </div>
        </div>

        <div className="text-center text-sm">
          <p className="text-muted-foreground">
            Don&apos;t have an account?{' '}
            <Link
              to="/sign-up"
              className="text-primary hover:underline"
              search={{ from: router.state.location.pathname }}
            >
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </AuthFormContainer>
  )
}
