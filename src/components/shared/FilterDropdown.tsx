import { useState } from 'react'
import type { FilterCondition, FilterField, FilterState } from '@/types/filter'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { FilterIcon, Plus, Trash } from '@/components/icons'
import { cn } from '@/lib/utils'

interface FilterDropdownProps {
  fields: Array<FilterField>
  filterState: FilterState
  onChange: (filterState: FilterState) => void
  className?: string
}

export function FilterDropdown({
  fields,
  filterState,
  onChange,
  className,
}: FilterDropdownProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [searchValues, setSearchValues] = useState<Record<string, string>>({})

  const activeFiltersCount = filterState.conditions.length

  const generateId = () => Math.random().toString(36).substring(2, 9)

  const addFilter = () => {
    const newCondition: FilterCondition = {
      id: generateId(),
      field: fields[0]?.key || '',
      value: null,
    }

    onChange({
      ...filterState,
      conditions: [...filterState.conditions, newCondition],
      isActive: true,
    })
  }

  const removeFilter = (id: string) => {
    const newConditions = filterState.conditions.filter(
      (condition) => condition.id !== id,
    )
    onChange({
      ...filterState,
      conditions: newConditions,
      isActive: newConditions.length > 0,
    })
  }

  const updateFilter = (id: string, updates: Partial<FilterCondition>) => {
    const newConditions = filterState.conditions.map((condition) =>
      condition.id === id ? { ...condition, ...updates } : condition,
    )

    onChange({
      ...filterState,
      conditions: newConditions,
      isActive: newConditions.length > 0,
    })
  }

  const resetFilters = () => {
    onChange({
      conditions: [],
      isActive: false,
    })
    setSearchValues({})
  }

  const getFieldByKey = (key: string) =>
    fields.find((field) => field.key === key)

  const renderValueInput = (condition: FilterCondition) => {
    const field = getFieldByKey(condition.field)
    if (!field) return null

    switch (field.type) {
      case 'text':
        return (
          <Input
            placeholder="القيمة..."
            value={(condition.value as string) || ''}
            onChange={(e) =>
              updateFilter(condition.id, { value: e.target.value })
            }
            className="h-8 text-sm flex-1 min-w-0"
          />
        )

      case 'select':
        return (
          <Select
            value={(condition.value as string) || ''}
            onValueChange={(value) => updateFilter(condition.id, { value })}
          >
            <SelectTrigger className="h-8 min-w-[120px] text-sm [&>span]:text-right [&>svg]:order-first">
              <SelectValue placeholder="اختر قيمة..." />
            </SelectTrigger>
            <SelectContent>
              {field.options
                ?.filter((option) => option.label && option.label.trim() !== '')
                .map((option) => (
                  <SelectItem
                    key={option.value}
                    value={option.value.toString()}
                    className="justify-between"
                  >
                    <span className="text-right flex-1 pr-2">
                      {option.label}
                    </span>
                    {option.count !== undefined && (
                      <span className="text-xs text-gray-500 bg-gray-100 px-1 py-0.5 rounded ml-2">
                        {option.count}
                      </span>
                    )}
                  </SelectItem>
                ))}
            </SelectContent>
          </Select>
        )

      case 'multiSelect':
        const selectedValues = Array.isArray(condition.value)
          ? (condition.value as Array<string | number>).map((v) => v.toString())
          : []
        const searchKey = condition.id
        const searchValue = searchValues[searchKey] || ''

        const filteredOptions =
          field.options?.filter(
            (option) =>
              option.label &&
              option.label.trim() !== '' &&
              option.label.toLowerCase().includes(searchValue.toLowerCase()),
          ) || []

        return (
          <div className="min-w-[180px] flex-1">
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className="h-8 w-full justify-between text-sm font-normal [&>span]:text-right [&>svg]:order-first"
                >
                  <span className="truncate">
                    {selectedValues.length > 0
                      ? `تم اختيار ${selectedValues.length} خيارات`
                      : 'اختر الخيارات...'}
                  </span>
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-60 p-0" align="start">
                <div className="p-3 border-b">
                  <Input
                    placeholder="البحث في الخيارات..."
                    value={searchValue}
                    onChange={(e) =>
                      setSearchValues({
                        ...searchValues,
                        [searchKey]: e.target.value,
                      })
                    }
                    className="h-8 text-sm"
                  />
                </div>
                <div className="max-h-48 overflow-y-auto p-2">
                  {filteredOptions.map((option) => {
                    const isSelected = selectedValues.includes(
                      option.value.toString(),
                    )
                    return (
                      <div
                        key={option.value}
                        className="flex items-center justify-between p-2 hover:bg-gray-50 rounded cursor-pointer"
                        onClick={() => {
                          const newValues = isSelected
                            ? selectedValues.filter(
                                (v) => v !== option.value.toString(),
                              )
                            : [...selectedValues, option.value.toString()]
                          updateFilter(condition.id, { value: newValues })
                        }}
                      >
                        <div className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            checked={isSelected}
                            readOnly
                            className="w-4 h-4  rounded border-gray-300"
                          />
                          <span className="text-sm text-right">
                            {option.label}
                          </span>
                        </div>
                        {option.count !== undefined && (
                          <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded mr-2">
                            {option.count}
                          </span>
                        )}
                      </div>
                    )
                  })}
                  {filteredOptions.length === 0 && (
                    <div className="text-center py-4 text-sm text-gray-500">
                      لا توجد خيارات
                    </div>
                  )}
                </div>
              </PopoverContent>
            </Popover>
          </div>
        )

      default:
        return null
    }
  }

  const hasNoFilters = filterState.conditions.length === 0

  return (
    <div className={className}>
      <Popover open={isOpen} onOpenChange={setIsOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            size="sm"
            className={cn(
              'h-9 px-3 gap-2 bg-[#f7f7f7] border-none text-[#5c5c5c] text-sm font-medium rounded-lg hover:bg-[#ebebeb] transition-colors',
            )}
          >
            <FilterIcon size={20} />
            <span>
              {activeFiltersCount > 0 ? `تصفية ${activeFiltersCount}` : 'تصفية'}
            </span>
          </Button>
        </PopoverTrigger>

        <PopoverContent className="w-[400px] p-0" align="start" sideOffset={5}>
          <div className="border-b p-4">
            <h4 className="text-sm font-medium text-gray-900">المرشحات</h4>
          </div>

          {hasNoFilters ? (
            <div className="p-6 text-center">
              <div className="text-sm text-gray-500 mb-4">
                لم يتم تطبيق مرشحات
              </div>
              <p className="text-xs text-gray-400 mb-4">
                أضف مرشحات لتنقيح صفوفك.
              </p>
              <Button
                onClick={addFilter}
                size="sm"
                className="h-8 px-3 text-sm"
              >
                إضافة مرشح
              </Button>
            </div>
          ) : (
            <div className="max-h-96 overflow-y-auto">
              <div className="p-4 space-y-3 w-full">
                {filterState.conditions.map((condition, index) => {
                  return (
                    <div key={condition.id} className="space-y-2">
                      {index > 0 && (
                        <div className="text-xs text-gray-500 text-center py-1">
                          و
                        </div>
                      )}

                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-500 min-w-[40px] flex-shrink-0">
                          حيث
                        </span>

                        {/* Field Selector */}
                        <Select
                          value={condition.field}
                          onValueChange={(value) => {
                            updateFilter(condition.id, {
                              field: value,
                              value: null,
                            })
                          }}
                        >
                          <SelectTrigger className="h-8  text-sm flex-shrink-0 [&>span]:text-right [&>svg]:order-first">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {fields.map((field) => (
                              <SelectItem
                                key={field.key}
                                value={field.key}
                                className="text-right"
                              >
                                {field.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>

                        {/* Value Input */}
                        {renderValueInput(condition)}

                        {/* Remove Filter Button */}
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeFilter(condition.id)}
                          className="h-8 w-8 p-0 hover:bg-red-50 hover:text-red-600 flex-shrink-0"
                        >
                          <Trash size={14} />
                        </Button>
                      </div>
                    </div>
                  )
                })}
              </div>

              <div className="border-t p-4 flex items-center justify-between">
                <Button
                  // variant="ghost"
                  onClick={addFilter}
                  variant="secondary"
                >
                  <Plus size={14} className="mr-1" />
                  إضافة مرشح
                </Button>

                <Button variant="secondary" onClick={resetFilters}>
                  إعادة تعيين المرشحات
                </Button>
              </div>
            </div>
          )}
        </PopoverContent>
      </Popover>
    </div>
  )
}
