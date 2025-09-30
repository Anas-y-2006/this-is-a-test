import { useTranslation } from 'react-i18next'
import { SearchIconInput } from '@/components/shared/SearchIconInput'
import { FilterDropdown } from '@/components/shared'
import type { FilterField, FilterState } from '@/types/filter'
import type { CoursesTabs } from './pages/CoursesPage/useCoursesPage'

interface CourseTabControlsProps {
  selectedTab: CoursesTabs
  searchQuery: string
  onSearchChange: (query: string) => void
  filterState: FilterState
  onFilterChange: (filterState: FilterState) => void
}

export const CourseTabControls = ({
  selectedTab,
  searchQuery,
  onSearchChange,
  filterState,
  onFilterChange,
}: CourseTabControlsProps) => {
  const { t } = useTranslation()

  const getFilterFields = (): Array<FilterField> => {
    switch (selectedTab) {
      case 'courses':
        return [
          {
            key: 'status',
            label: t('courses.table.status'),
            type: 'select',
            options: [
              { label: t('courses.status.active'), value: 'active' },
              { label: t('courses.status.inactive'), value: 'inactive' },
            ],
          },
          {
            key: 'categoryName',
            label: t('courses.table.category'),
            type: 'text',
            options: [],
          },
          {
            key: 'classesPerWeek',
            label: t('courses.table.classesPerWeek'),
            type: 'text',
            options: [],
          },
        ]

      case 'categories':
        return [
          {
            key: 'courseCount',
            label: t('courses.categories.table.courseCount'),
            type: 'text',
            options: [],
          },
          {
            key: 'name',
            label: t('courses.categories.table.categoryName'),
            type: 'text',
            options: [],
          },
        ]

      default:
        return []
    }
  }

  const getSearchPlaceholder = () => {
    switch (selectedTab) {
      case 'courses':
        return t('courses.table.searchCourses')
      case 'categories':
        return t('courses.categories.table.searchCategories')
      default:
        return t('common.search')
    }
  }

  const renderControls = () => {
    const filterFields = getFilterFields()

    return (
      <div className="flex gap-2.5">
        <SearchIconInput
          searchQuery={searchQuery}
          handleSearchChange={onSearchChange}
          searchPlaceholder={getSearchPlaceholder()}
        />
        <FilterDropdown
          fields={filterFields}
          filterState={filterState}
          onChange={onFilterChange}
        />
      </div>
    )
  }

  return <div className="flex items-center">{renderControls()}</div>
}