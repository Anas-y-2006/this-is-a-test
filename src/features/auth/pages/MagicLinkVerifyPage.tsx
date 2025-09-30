import { Button } from '@shared/components/ui'
import { toast } from '@shared/hooks/use-toast'
import { Link, useRouter, useSearch } from '@tanstack/react-router'
import { ArrowLeft, CheckCircle, Loader2, XCircle } from 'lucide-react'
import { useEffect, useState } from 'react'

import { useVerifyMagicLink } from '../api'
import { AuthFormContainer } from '../components/AuthFormContainer'
import { useAuthStore } from '../stores/auth-store'

export function MagicLinkVerifyPage() {
  const router = useRouter()
  const { setUser, setAccessToken } = useAuthStore()
  const [verificationState, setVerificationState] = useState<
    'verifying' | 'success' | 'error'
  >('verifying')

  // Get token from URL search params
  const search = useSearch({ strict: false })
  const token = (search as any)?.token

  const { execute: verifyMagicLink, isPending } = useVerifyMagicLink({
    onSuccess: (data) => {
      setVerificationState('success')

      // Set auth data from response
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

      // Redirect to dashboard after a brief delay
      setTimeout(() => {
        router.navigate({ to: '/' })
      }, 2000)
    },
    onError: (error: any) => {
      setVerificationState('error')
      toast({
        title: 'Invalid magic link',
        description:
          error.response?.data?.message ||
          'This link is invalid or has expired',
        variant: 'destructive',
      })
    },
  })

  useEffect(() => {
    if (token) {
      verifyMagicLink(token)
    } else {
      setVerificationState('error')
    }
  }, [token, verifyMagicLink])

  return (
    <AuthFormContainer>
      <div className="space-y-6">
        <div className="space-y-2 text-center">
          {verificationState === 'verifying' ||
            (isPending && (
              <>
                <div className="flex justify-center">
                  <div className="bg-primary/10 rounded-full p-3">
                    <Loader2 className="text-primary h-8 w-8 animate-spin" />
                  </div>
                </div>
                <h1 className="text-xl font-semibold">
                  Verifying magic link...
                </h1>
                <p className="text-muted-foreground text-sm">
                  Please wait while we sign you in.
                </p>
              </>
            ))}

          {verificationState === 'success' && (
            <>
              <div className="flex justify-center">
                <div className="rounded-full bg-green-100 p-3">
                  <CheckCircle className="h-8 w-8 text-green-600" />
                </div>
              </div>
              <h1 className="text-xl font-semibold">Sign in successful!</h1>
              <p className="text-muted-foreground text-sm">
                Redirecting you to your dashboard...
              </p>
            </>
          )}

          {verificationState === 'error' && (
            <>
              <div className="flex justify-center">
                <div className="rounded-full bg-red-100 p-3">
                  <XCircle className="h-8 w-8 text-red-600" />
                </div>
              </div>
              <h1 className="text-xl font-semibold">Invalid magic link</h1>
              <p className="text-muted-foreground text-sm">
                This link is invalid, expired, or has already been used.
              </p>
            </>
          )}
        </div>

        {verificationState === 'error' && (
          <div className="space-y-4">
            <div className="bg-muted/50 rounded-lg p-4">
              <div className="space-y-2 text-sm">
                <p className="font-medium">What you can do:</p>
                <ul className="text-muted-foreground list-inside list-disc space-y-1">
                  <li>Request a new magic link</li>
                  <li>Try signing in with OTP instead</li>
                  <li>Use your password to sign in</li>
                </ul>
              </div>
            </div>

            <div className="grid gap-3">
              <Button asChild>
                <Link to="/magic-link">Request new magic link</Link>
              </Button>

              <div className="flex gap-3">
                <Button variant="outline" className="flex-1" asChild>
                  <Link to="/otp-login">Use OTP</Link>
                </Button>
                <Button variant="outline" className="flex-1" asChild>
                  <Link to="/sign-in">Use Password</Link>
                </Button>
              </div>
            </div>
          </div>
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
