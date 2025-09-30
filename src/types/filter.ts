export type FilterFieldType = 'text' | 'select' | 'multiSelect'

export interface FilterOption {
  label: string
  value: string | number
  count?: number
}

export interface FilterField {
  key: string
  label: string
  type: FilterFieldType
  options?: Array<FilterOption>
}

export interface FilterCondition {
  id: string
  field: string
  value: string | Array<string> | null
}

export interface FilterState {
  conditions: Array<FilterCondition>
  isActive: boolean
}
