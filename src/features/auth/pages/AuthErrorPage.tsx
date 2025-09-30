import { Button } from '@shared/components/ui'
import { Link, useSearch } from '@tanstack/react-router'
import { AlertCircle, RefreshCw } from 'lucide-react'

import { AuthFormContainer } from '../components/AuthFormContainer'

export function AuthErrorPage() {
  const search = useSearch({ from: '/_auth/auth-error' })
  const message = search.message || 'Authentication failed'
  const type = search.type || 'error'

  const getErrorIcon = () => {
    switch (type) {
      case 'oauth':
        return <AlertCircle className="h-16 w-16 text-orange-500" />
      case 'verification':
        return <AlertCircle className="h-16 w-16 text-blue-500" />
      case 'expired':
        return <AlertCircle className="h-16 w-16 text-yellow-500" />
      default:
        return <AlertCircle className="h-16 w-16 text-red-500" />
    }
  }

  const getErrorTitle = () => {
    switch (type) {
      case 'oauth':
        return 'OAuth Authentication Failed'
      case 'verification':
        return 'Verification Failed'
      case 'expired':
        return 'Link Expired'
      case 'magic-link':
        return 'Magic Link Error'
      default:
        return 'Authentication Error'
    }
  }

  const getErrorMessage = () => {
    const decodedMessage = decodeURIComponent(message)

    switch (type) {
      case 'oauth':
        return (
          decodedMessage ||
          'Failed to authenticate with the OAuth provider. Please try again.'
        )
      case 'verification':
        return (
          decodedMessage ||
          'Unable to verify your email address. The link may be invalid or expired.'
        )
      case 'expired':
        return (
          decodedMessage ||
          'The verification link has expired. Please request a new one.'
        )
      case 'magic-link':
        return (
          decodedMessage ||
          'The magic link is invalid or has expired. Please request a new one.'
        )
      default:
        return decodedMessage
    }
  }

  const getSuggestedActions = () => {
    switch (type) {
      case 'oauth':
        return (
          <div className="space-y-2">
            <Button asChild className="w-full">
              <Link to="/sign-in">Try Again</Link>
            </Button>
            <Button asChild variant="outline" className="w-full">
              <Link to="/sign-up">Create Account</Link>
            </Button>
          </div>
        )
      case 'verification':
      case 'expired':
        return (
          <div className="space-y-2">
            <Button asChild className="w-full">
              <Link to="/confirm-email">Request New Verification</Link>
            </Button>
            <Button asChild variant="outline" className="w-full">
              <Link to="/sign-in">Back to Sign In</Link>
            </Button>
          </div>
        )
      case 'magic-link':
        return (
          <div className="space-y-2">
            <Button asChild className="w-full">
              <Link to="/sign-in">Request New Magic Link</Link>
            </Button>
            <Button asChild variant="outline" className="w-full">
              <Link to="/sign-up">Create Account</Link>
            </Button>
          </div>
        )
      default:
        return (
          <div className="space-y-2">
            <Button onClick={() => window.location.reload()} className="w-full">
              <RefreshCw className="mr-2 h-4 w-4" />
              Try Again
            </Button>
            <Button asChild variant="outline" className="w-full">
              <Link to="/sign-in">Back to Sign In</Link>
            </Button>
          </div>
        )
    }
  }

  return (
    <AuthFormContainer>
      <div className="space-y-6 text-center">
        <div className="flex justify-center">{getErrorIcon()}</div>

        <div className="space-y-2">
          <h1 className="text-xl font-semibold text-red-600">
            {getErrorTitle()}
          </h1>
          <p className="text-muted-foreground max-w-md text-sm">
            {getErrorMessage()}
          </p>
        </div>

        {getSuggestedActions()}

        <div className="text-center">
          <p className="text-muted-foreground text-xs">
            If you continue to experience issues, please contact support.
          </p>
        </div>
      </div>
    </AuthFormContainer>
  )
}
