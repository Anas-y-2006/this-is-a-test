import { cn } from '@/lib/utils'
import { SearchIcon } from '../icons'
import { Input } from '../ui'

interface SearchIconInputProps {
  searchPlaceholder: string
  searchQuery: string
  handleSearchChange: (value: string) => void
  className?: string
}

export function SearchIconInput({
  searchPlaceholder,
  searchQuery,
  handleSearchChange,
  className,
}: SearchIconInputProps) {
  return (
    <div className={cn('relative w-60', className)}>
      <Input
        placeholder={searchPlaceholder}
        value={searchQuery}
        onChange={(e) => handleSearchChange(e.target.value)}
        className={cn('h-9 border rounded-lg text-sm', {
          'rtl:pr-8 ltr:pl-8': !searchQuery,
        })}
      />
      <SearchIcon
        size={20}
        className={cn(
          'absolute ltr:left-3 rtl:right-2 top-1/2 -translate-y-1/2 text-neutral-400',
          {
            hidden: !!searchQuery,
          },
        )}
      />
    </div>
  )
}
