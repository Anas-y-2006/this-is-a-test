import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'

import { ArrowLeft } from '@/components/icons'
import { cn } from '@/lib/utils'

interface PaginationProps {
  currentPage: number
  totalPages: number
  totalItems: number
  pageSize: number
  pageSizeOptions?: Array<number>
  selectedCount?: number
  onPageChange: (page: number) => void
  onPageSizeChange?: (size: number) => void
  showFirstLast?: boolean
  showRowSelection?: boolean
  showPageSizeSelector?: boolean
  className?: string
}

export const Pagination = ({
  currentPage,
  totalPages,
  totalItems,
  pageSize,
  pageSizeOptions = [5, 10, 20, 50],
  selectedCount = 0,
  onPageChange,
  onPageSizeChange,
  showFirstLast = false,
  showRowSelection = false,
  showPageSizeSelector = true,
  className,
}: PaginationProps) => {
  const { t, i18n } = useTranslation()
  const isRTL = i18n.language === 'ar'

  const startItem = Math.min((currentPage - 1) * pageSize + 1, totalItems)
  const endItem = Math.min(currentPage * pageSize, totalItems)

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      onPageChange(page)
    }
  }

  const handlePageSizeChange = (newPageSize: string) => {
    if (onPageSizeChange) {
      onPageSizeChange(parseInt(newPageSize))
    }
  }

  return (
    <div
      className={cn(
        'flex items-center justify-between gap-4 py-4 w-full',
        // isRTL ? 'flex-row-reverse' : 'flex-row',
        className,
      )}
    >
      <Button
        variant="outline"
        size="sm"
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={cn(
          'h-8 px-3 gap-1',
          isRTL ? 'flex-row-reverse' : 'flex-row',
        )}
      >
        <span className="text-sm">{t('pagination.previous')}</span>
        <ArrowLeft
          size={16}
          className={cn(isRTL ? 'rotate-180' : 'rotate-0')}
        />
      </Button>

      <span className="text-sm text-gray-600 whitespace-nowrap">
        {t('pagination.pageOf', {
          current: currentPage,
          total: totalPages,
        })}
      </span>

      <Button
        variant="outline"
        size="sm"
        onClick={() => handlePageChange(currentPage + 1)}
        disabled={currentPage >= totalPages}
        className={cn(
          'h-8 px-3 gap-1',
          isRTL ? 'flex-row-reverse' : 'flex-row',
        )}
      >
        <ArrowLeft
          size={16}
          className={cn(isRTL ? 'rotate-0' : 'rotate-180')}
        />
        <span className="text-sm">{t('pagination.next')}</span>
      </Button>
    </div>
  )
}
