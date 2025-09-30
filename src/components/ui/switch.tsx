import * as React from 'react'
import * as SwitchPrimitive from '@radix-ui/react-switch'
import { cn } from '@/lib/utils'
function Switch({
  className,
  ...props
}: React.ComponentProps<typeof SwitchPrimitive.Root>) {
  // Detect RTL direction from document or closest element
  const [isRtl, setIsRtl] = React.useState(false)

  React.useEffect(() => {
    const checkDirection = () => {
      const direction =
        document.documentElement.dir ||
        getComputedStyle(document.documentElement).direction ||
        'ltr'
      setIsRtl(direction === 'rtl')
    }

    checkDirection()

    // Listen for direction changes
    const observer = new MutationObserver(checkDirection)
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['dir', 'class'],
    })

    return () => observer.disconnect()
  }, [])

  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        'peer data-[state=checked]:bg-primary data-[state=unchecked]:bg-input focus-visible:border-ring focus-visible:ring-ring/50 dark:data-[state=unchecked]:bg-input/80 inline-flex h-[1.15rem] w-9 shrink-0 items-center rounded-full border border-transparent shadow-xs transition-all outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          'bg-background dark:data-[state=unchecked]:bg-foreground dark:data-[state=checked]:bg-primary-foreground pointer-events-none block size-4 rounded-full ring-0 transition-transform',
          isRtl
            ? 'data-[state=checked]:-translate-x-4.5'
            : 'data-[state=checked]:translate-x-4 ',
        )}
      />
    </SwitchPrimitive.Root>
  )
}
export { Switch }
