import { Button } from '@shared/components/ui'
import { Link } from '@tanstack/react-router'
import { ShieldAlert } from 'lucide-react'

export function Unauthorized() {
  return (
    <div className="flex min-h-[400px] flex-col items-center justify-center space-y-4 text-center">
      <ShieldAlert className="h-16 w-16 text-muted-foreground" />
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">Access Denied</h1>
        <p className="text-muted-foreground max-w-md">
          You don&apos;t have permission to access this resource. Please contact
          your administrator if you believe this is an error.
        </p>
      </div>
      <div className="flex gap-2">
        <Button asChild variant="outline">
          <Link to="/">Go Home</Link>
        </Button>
        <Button asChild>
          <Link to="/sign-in">Sign In</Link>
        </Button>
      </div>
    </div>
  )
}
