import { useState } from 'react'
import { Separator } from '../ui'
import { FilterDropdown } from './FilterDropdown'
import type { ReactNode } from 'react'
import type { FilterCondition, FilterField, FilterState } from '@/types/filter'
import { Input } from '@/components/ui/input'
import { SearchIcon } from '@/components/icons'
import { cn } from '@/lib/utils'

export interface TableColumn<T> {
  key: string
  header: string
  width?: string
  render: (item: T) => ReactNode
  searchable?: boolean
  filterable?: boolean
  filterField?: FilterField
}

export interface GenericTableProps<T> {
  data: Array<T>
  columns: Array<TableColumn<T>>
  searchPlaceholder?: string
  searchValue?: string
  onSearch?: (query: string) => void
  keyExtractor: (item: T) => string | number
  className?: string
  filterState?: FilterState
  onFilterChange?: (filterState: FilterState) => void
  enableFiltering?: boolean
}

export function GenericTable<T>({
  data,
  columns,
  searchPlaceholder = 'البحث...',
  searchValue,
  onSearch,
  keyExtractor,
  className = '',
  filterState = { conditions: [], isActive: false },
  onFilterChange,
  enableFiltering = false,
}: GenericTableProps<T>) {
  const [internalSearchQuery, setInternalSearchQuery] = useState('')

  const searchQuery =
    searchValue !== undefined ? searchValue : internalSearchQuery

  const handleSearchChange = (value: string) => {
    if (searchValue !== undefined && onSearch) {
      onSearch(value)
    } else {
      setInternalSearchQuery(value)
    }
  }

  const filterFields: Array<FilterField> = columns
    .filter((col) => col.filterable !== false)
    .map(
      (col) =>
        col.filterField || {
          key: col.key,
          label: col.header,
          type: 'text' as const,
        },
    )

  const evaluateFilterCondition = (
    item: T,
    condition: FilterCondition,
  ): boolean => {
    const column = columns.find((col) => col.key === condition.field)
    if (!column) return true

    const rendered = column.render(item)
    let itemValue = typeof rendered === 'string' ? rendered : String(rendered)
    const conditionValue = condition.value

    if (
      !conditionValue ||
      (Array.isArray(conditionValue) && conditionValue.length === 0)
    )
      return true

    if (
      condition.field === 'status' &&
      typeof item === 'object' &&
      item !== null
    ) {
      const statusItem = item as any
      itemValue = statusItem.status || itemValue
    }

    if (Array.isArray(conditionValue)) {
      return conditionValue.some((val) => {
        const valStr = String(val).toLowerCase()

        if (condition.field === 'status') {
          return itemValue.toLowerCase() === valStr
        }

        return itemValue.toLowerCase().includes(valStr)
      })
    }

    const field = filterFields.find((f) => f.key === condition.field)
    if (field?.type === 'select' || condition.field === 'status') {
      return itemValue.toLowerCase() === String(conditionValue).toLowerCase()
    }

    return itemValue
      .toLowerCase()
      .includes(String(conditionValue).toLowerCase())
  }

  const applyFilters = (items: Array<T>): Array<T> => {
    if (!filterState.isActive || filterState.conditions.length === 0) {
      return items
    }

    return items.filter((item) =>
      filterState.conditions.every((condition) =>
        evaluateFilterCondition(item, condition),
      ),
    )
  }

  const applySearch = (items: Array<T>): Array<T> => {
    if (!searchQuery.trim()) return items

    return items.filter((item) => {
      return columns
        .filter((col) => col.searchable !== false)
        .some((col) => {
          const rendered = col.render(item)
          if (typeof rendered === 'string') {
            return rendered.toLowerCase().includes(searchQuery.toLowerCase())
          }
          return false
        })
    })
  }

  const filteredData =
    onSearch && searchValue !== undefined
      ? applyFilters(data) // When search is controlled, parent handles search but we handle filters
      : applySearch(applyFilters(data)) // Apply both filters and search

  return (
    <div className={`bg-white rounded-md  ${className}`}>
      {/* Header with Search and Filter */}
      <div className="flex items-center gap-2.5 mb-3">
        <div className="relative w-60">
          <Input
            placeholder={searchPlaceholder}
            value={searchQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
            className={cn(
              'h-9 bg-white border border-[#ebebeb] rounded-lg text-sm text-right placeholder:text-neutral-400 shadow-[0px_1px_2px_0px_rgba(10,13,20,0.03)]',
              { 'rtl:pr-8 ltr:pl-8': !searchQuery },
            )}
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

        {enableFiltering && filterFields.length > 0 && onFilterChange && (
          <FilterDropdown
            fields={filterFields}
            filterState={filterState}
            onChange={onFilterChange}
          />
        )}
      </div>

      <Separator className="my-3" />

      <div className="w-full overflow-x-auto rounded-md border border-[#ebebeb]">
        <div className="min-w-full">
          {/* Table Header */}
          <div className="flex bg-[#f7f7f7] min-w-full">
            {columns.map((column, index) => (
              <div
                key={column.key}
                className={`h-9 flex items-center  px-3 ${column.width || 'flex-1'} ${
                  // First column (rightmost in RTL) gets extra padding
                  index === 0 ? 'pr-5' : ''
                }`}
              >
                <span className="text-sm text-[#5c5c5c] font-normal whitespace-nowrap">
                  {column.header}
                </span>
              </div>
            ))}
          </div>

          {/* Table Body */}
          <div className="bg-white min-w-full">
            {filteredData.map((item) => (
              <div key={keyExtractor(item)} className={`flex h-16 min-w-full`}>
                {columns.map((column, colIndex) => (
                  <div
                    key={column.key}
                    className={`flex items-center  px-3 ${column.width || 'flex-1'} ${
                      // First column (rightmost in RTL) gets extra padding
                      colIndex === 0 ? 'pr-5' : ''
                    }`}
                  >
                    {column.render(item)}
                  </div>
                ))}
              </div>
            ))}

            {filteredData.length === 0 && (
              <div className="flex items-center justify-center h-32 min-w-full">
                <div className="text-center">
                  <div className="text-sm text-gray-500">
                    لا توجد بيانات للعرض
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
