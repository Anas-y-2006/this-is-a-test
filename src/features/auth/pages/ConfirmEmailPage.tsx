import { Button } from '@shared/components/ui'
import { toast } from '@shared/hooks/use-toast'
import { Link, useRouter, useSearch } from '@tanstack/react-router'
import { CheckCircle, Mail, RefreshCw, XCircle } from 'lucide-react'
import { useEffect, useState } from 'react'

import { useResendVerification } from '../api'
import { AuthFormContainer } from '../components/AuthFormContainer'
import { useAuthStore } from '../stores/auth-store'

export function ConfirmEmailPage() {
  const router = useRouter()
  const search = useSearch({ from: '/_auth/confirm-email' })
  const { user } = useAuthStore()
  const [status, setStatus] = useState<
    'verifying' | 'success' | 'error' | 'expired' | 'awaiting'
  >(search.token ? 'verifying' : 'awaiting')

  const { execute: resendVerification, isPending: isResending } =
    useResendVerification({
      onSuccess: () => {
        toast({
          title: 'Verification email sent',
          description: 'Please check your email for the verification link.',
        })
      },
      onError: (error: any) => {
        if (error.response?.status === 404) {
          toast({
            title: 'Account not found',
            description: 'Please sign up for a new account.',
            variant: 'destructive',
          })
        } else {
          toast({
            title: 'Error',
            description:
              error.response?.data?.message ||
              'Failed to resend verification email',
            variant: 'destructive',
          })
        }
      },
      customErrorHandling: true,
    })

  useEffect(() => {
    const verifyEmail = async () => {
      const token = search.token

      // If no token, this is the awaiting verification flow
      if (!token) {
        return
      }

      try {
        // Call verification endpoint
        const response = await fetch(
          `${import.meta.env.VITE_BASE_URL}/auth/verify-email?token=${token}`,
        )

        if (response.ok) {
          setStatus('success')
          toast({
            title: 'Email verified',
            description: 'Your email has been successfully verified.',
          })

          setTimeout(() => {
            router.navigate({ to: '/' })
          }, 3000)
        } else {
          const error = await response.json()
          if (error.message?.includes('expired')) {
            setStatus('expired')
          } else {
            setStatus('error')
          }
        }
      } catch (error) {
        setStatus('error')
      }
    }

    verifyEmail()
  }, [search.token, router])

  const handleResendVerification = () => {
    const email = search.email || user?.email
    if (email) {
      resendVerification(email)
    }
  }

  const getStatusIcon = () => {
    switch (status) {
      case 'verifying':
        return <RefreshCw className="h-16 w-16 animate-spin text-blue-500" />
      case 'success':
        return <CheckCircle className="h-16 w-16 text-green-500" />
      case 'error':
      case 'expired':
        return <XCircle className="h-16 w-16 text-red-500" />
      case 'awaiting':
        return <Mail className="h-16 w-16 text-blue-500" />
      default:
        return <Mail className="h-16 w-16 text-gray-500" />
    }
  }

  const getStatusTitle = () => {
    switch (status) {
      case 'verifying':
        return 'Verifying your email...'
      case 'success':
        return 'Email verified successfully!'
      case 'expired':
        return 'Verification link expired'
      case 'error':
        return 'Verification failed'
      case 'awaiting':
        return 'Check your email'
      default:
        return 'Email verification'
    }
  }

  const getStatusMessage = () => {
    const email = search.email || user?.email
    switch (status) {
      case 'verifying':
        return 'Please wait while we verify your email address.'
      case 'success':
        return 'Your email has been verified. You will be redirected to your dashboard shortly.'
      case 'expired':
        return 'Your verification link has expired. Please request a new one.'
      case 'error':
        return 'We encountered an error verifying your email. Please try again or contact support.'
      case 'awaiting':
        return email
          ? `We've sent a verification link to ${email}. Click the link in your email to verify your account.`
          : 'Please verify your email address to continue.'
      default:
        return ''
    }
  }

  return (
    <AuthFormContainer>
      <div className="space-y-6 text-center">
        <div className="flex justify-center">{getStatusIcon()}</div>

        <div className="space-y-2">
          <h1 className="text-xl font-semibold">{getStatusTitle()}</h1>
          <p className="text-muted-foreground max-w-md text-sm">
            {getStatusMessage()}
          </p>
        </div>

        {(status === 'expired' ||
          status === 'error' ||
          status === 'awaiting') && (
          <div className="space-y-4">
            <Button
              onClick={handleResendVerification}
              disabled={isResending || (!search.email && !user?.email)}
              className="w-full"
            >
              {isResending ? (
                <>
                  <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Mail className="mr-2 h-4 w-4" />
                  {status === 'awaiting'
                    ? 'Send verification email'
                    : 'Resend verification email'}
                </>
              )}
            </Button>

            {!search.email && !user?.email && (
              <p className="text-muted-foreground text-sm">
                Please sign in to resend the verification email.
              </p>
            )}
          </div>
        )}

        {status === 'success' && (
          <div className="space-y-4">
            <Button asChild className="w-full">
              <Link to="/">Continue to Dashboard</Link>
            </Button>
          </div>
        )}

        <div className="text-center">
          <Link to="/sign-in" className="text-primary text-sm hover:underline">
            Back to Sign In
          </Link>
        </div>
      </div>
    </AuthFormContainer>
  )
}
