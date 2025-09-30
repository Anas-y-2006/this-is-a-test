import { motion } from 'framer-motion'
import { Suspense } from 'react'

export const AuthFormContainer = ({
  showTerms = false,
  fadeInDuration = 0.5,
  children,
}: {
  showTerms?: boolean
  fadeInDuration?: number
  children: React.ReactNode
}) => {
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-between">
      <div className="grow basis-0">
        <div className="h-24" />
      </div>

      <motion.div
        className="relative flex w-full flex-col items-center justify-center px-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: fadeInDuration }}
      >
        <Suspense>
          <div className="w-full max-w-sm">{children}</div>
        </Suspense>
      </motion.div>

      <div className="flex grow basis-0 flex-col justify-end">
        {showTerms && (
          <p className="px-20 py-8 text-center text-xs font-medium text-neutral-500 md:px-0">
            By continuing, you agree to MyKuroot&rsquo;s{' '}
            <a
              href="https://mykuroot.com/legal/terms"
              target="_blank"
              className="font-semibold text-neutral-600 hover:text-neutral-800"
              rel="noreferrer"
            >
              Terms of Service
            </a>{' '}
            and{' '}
            <a
              href="https://mykuroot.com/legal/privacy"
              target="_blank"
              className="font-semibold text-neutral-600 hover:text-neutral-800"
              rel="noreferrer"
            >
              Privacy Policy
            </a>
          </p>
        )}
      </div>
    </div>
  )
}
