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
import { Link, useSearch } from '@tanstack/react-router'
import { ArrowLeft, CheckCircle, Loader2, Mail, Sparkles } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod/v4'

import { useSendMagicLink } from '../api'
import { AuthFormContainer } from '../components/AuthFormContainer'
import { emailSchema } from '../types/auth'

const emailFormSchema = z.object({
  email: emailSchema,
})

type EmailFormData = z.infer<typeof emailFormSchema>

export function MagicLinkRequestPage() {
  const search = useSearch({ from: '/_auth/magic-link' })
  const [emailSent, setEmailSent] = useState(false)
  const [sentEmail, setSentEmail] = useState('')

  const { execute: sendMagicLink, isPending: isSendingLink } = useSendMagicLink(
    {
      onSuccess: () => {
        setEmailSent(true)
        toast({
          title: 'Magic link sent',
          description: 'Please check your email for the sign-in link.',
        })
      },
      onError: (error: any) => {
        toast({
          title: 'Error',
          description:
            error.response?.data?.message || 'Failed to send magic link',
          variant: 'destructive',
        })
      },
    },
  )

  const form = useForm<EmailFormData>({
    resolver: zodResolver(emailFormSchema),
    defaultValues: { email: search.email || '' },
  })

  // Auto-send magic link if email is provided in search params
  useEffect(() => {
    if (search.email && !emailSent) {
      setSentEmail(search.email)
      sendMagicLink(search.email)
    }
  }, [search.email, emailSent, sendMagicLink])

  const handleSubmit = (data: EmailFormData) => {
    setSentEmail(data.email)
    sendMagicLink(data.email)
  }

  const handleResendLink = () => {
    sendMagicLink(sentEmail)
  }

  if (emailSent) {
    return (
      <AuthFormContainer>
        <div className="space-y-6 text-center">
          <div className="flex justify-center">
            <div className="bg-green-100 rounded-full p-3">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </div>

          <div className="space-y-2">
            <h1 className="text-xl font-semibold">Check your email</h1>
            <p className="text-muted-foreground text-sm max-w-md">
              We've sent a magic link to{' '}
              <span className="font-medium text-foreground">{sentEmail}</span>.
              Click the link in the email to sign in instantly.
            </p>
          </div>

          <div className="bg-muted/50 rounded-lg p-4 space-y-3">
            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <Mail className="h-4 w-4" />
              <span>The magic link will expire in 1 hour</span>
            </div>
            <div className="text-xs text-muted-foreground">
              Make sure to check your spam folder if you don't see the email
            </div>
          </div>

          <div className="space-y-3">
            <Button
              variant="outline"
              onClick={handleResendLink}
              disabled={isSendingLink}
              className="w-full"
            >
              {isSendingLink ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Mail className="mr-2 h-4 w-4" />
                  Resend magic link
                </>
              )}
            </Button>

            <div className="text-center">
              <p className="text-sm text-muted-foreground">
                Having trouble?{' '}
                <Link to="/otp-login" className="text-primary hover:underline">
                  Try OTP instead
                </Link>
              </p>
            </div>
          </div>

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

  return (
    <AuthFormContainer>
      <div className="space-y-6">
        <div className="space-y-2 text-center">
          <div className="flex justify-center">
            <div className="bg-gradient-to-br from-purple-100 to-blue-100 rounded-full p-3">
              <Sparkles className="h-6 w-6 text-purple-600" />
            </div>
          </div>
          <h1 className="text-xl font-semibold">Sign In with Magic Link</h1>
          <p className="text-muted-foreground text-sm max-w-md">
            Enter your email and we'll send you a secure link to sign in
            instantly—no password needed.
          </p>
        </div>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="space-y-6"
          >
            <FormField
              control={form.control}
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
                        disabled={isSendingLink}
                        autoFocus
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="submit" className="w-full" disabled={isSendingLink}>
              {isSendingLink ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Sending magic link...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Send magic link
                </>
              )}
            </Button>
          </form>
        </Form>

        <div className="space-y-4">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">
                Or
              </span>
            </div>
          </div>

          <div className="text-center space-y-2">
            <p className="text-sm text-muted-foreground">
              Prefer a different method?
            </p>
            <div className="flex gap-2 justify-center">
              <Link
                to="/otp-login"
                className="text-primary text-sm hover:underline"
              >
                Use OTP
              </Link>
              <span className="text-muted-foreground">•</span>
              <Link
                to="/sign-in"
                className="text-primary text-sm hover:underline"
              >
                Use Password
              </Link>
            </div>
          </div>
        </div>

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
