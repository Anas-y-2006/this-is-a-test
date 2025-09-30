import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export interface TableColumn<T> {
  key: string
  header: string
  width?: string
  render: (item: T) => ReactNode
}

export interface GenericTableProps<T> {
  data: Array<T>
  columns: Array<TableColumn<T>>
  keyExtractor: (item: T) => string | number
  className?: string
  renderHeader?: () => ReactNode
}

export function GenericTable<T>({
  data,
  columns,
  keyExtractor,
  className,
  renderHeader,
}: GenericTableProps<T>) {
  return (
    <div className={cn('space-y-4', className)}>
      {renderHeader?.()}

      {/* Table only - no header */}
      <div className="rounded-md border border-[#ebebeb]">
        <Table>
          <TableHeader>
            <TableRow className="bg-[#f7f7f7]">
              {columns.map((column, index) => (
                <TableHead
                  key={column.key}
                  className={cn(
                    'h-9 text-sm text-[#5c5c5c] font-normal rtl:text-right ltr:text-left',
                    column.width || 'w-[200px]',
                    index === 0 && 'rtl:pl-5 ltr:pr-5',
                  )}
                >
                  {column.header}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((item) => (
              <TableRow key={keyExtractor(item)} className="h-16">
                {columns.map((column, colIndex) => (
                  <TableCell
                    key={column.key}
                    className={cn(
                      'rtl:text-right ltr:text-left',
                      colIndex === 0 && 'rtl:pl-5 ltr:pr-5',
                    )}
                  >
                    {column.render(item)}
                  </TableCell>
                ))}
              </TableRow>
            ))}

            {data.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-32 text-center"
                >
                  <div className="text-sm text-gray-500">
                    لا توجد بيانات للعرض
                  </div>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
