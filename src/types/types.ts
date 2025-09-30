import type { QueryClient } from '@tanstack/react-query'

export interface AppRouterContext {
  queryClient: QueryClient
}

// Re-export filter types for convenience
export type {
  FilterField,
  FilterCondition,
  FilterState,
  FilterFieldType,
  FilterOption,
} from './filter'
