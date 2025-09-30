import { useMemo, useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useDebounceValue } from 'usehooks-ts'
import { useCoursePageContext } from '../../../contexts/CoursePageContext'
import { useCourses, useCategories } from '../../../api'
import { transformCoursesForDisplay } from '../../tables/CoursesTable'
import { transformCategoriesForDisplay } from '../../tables/CategoriesTable'
import type { FilterState } from '@/types/filter'

export type CoursesTabs = 'courses' | 'categories'

export function useCoursesPage() {
  const { t } = useTranslation()
  const context = useCoursePageContext()

  // Tab management
  const [selectedTab, setSelectedTab] = useState<CoursesTabs>('courses')

  // Search management
  const [searchQuery, setSearchQuery] = useState('')
  const [debouncedSearchQuery] = useDebounceValue(searchQuery, 300)

  // Filter management
  const [filterState, setFilterState] = useState<FilterState>({
    conditions: [],
    isActive: false,
  })

  // Courses data
  const {
    data: coursesData,
    isLoading: isLoadingCourses,
    error: coursesError,
  } = useCourses({ enabled: true })

  // Categories data
  const {
    data: categoriesData,
    isLoading: isLoadingCategories,
    error: categoriesError,
  } = useCategories({ enabled: true })

  // Reset search and filters when tab changes
  useEffect(() => {
    setSearchQuery('')
    setFilterState({
      conditions: [],
      isActive: false,
    })
  }, [selectedTab])

  // Create tabs configuration
  const tabs = useMemo(
    () => [
      {
        label: t('courses.tabs.courses'),
        onClick: () => setSelectedTab('courses'),
        isSelected: selectedTab === 'courses',
      },
      {
        label: t('courses.tabs.categories'),
        onClick: () => setSelectedTab('categories'),
        isSelected: selectedTab === 'categories',
      },
    ],
    [t, selectedTab],
  )

  // Transform data for display
  const transformedCoursesData = useMemo(() => {
    if (!coursesData || !categoriesData) return []

    const categoryMap = categoriesData.map(cat => ({
      categoryId: cat.categoryId,
      categoryName: cat.categoryName,
    }))

    return transformCoursesForDisplay(coursesData, categoryMap)
  }, [coursesData, categoriesData])

  const transformedCategoriesData = useMemo(() => {
    if (!categoriesData || !coursesData) return []

    // Calculate course counts per category
    const courseCounts = categoriesData.map(category => ({
      categoryId: category.categoryId,
      count: coursesData.filter(course => course.categoryId === category.categoryId).length,
    }))

    return transformCategoriesForDisplay(categoriesData, courseCounts)
  }, [categoriesData, coursesData])

  // Filter data based on search query
  const filteredCoursesData = useMemo(() => {
    if (!debouncedSearchQuery) return transformedCoursesData

    const query = debouncedSearchQuery.toLowerCase()
    return transformedCoursesData.filter(course =>
      course.name.toLowerCase().includes(query) ||
      course.description?.toLowerCase().includes(query) ||
      course.categoryName.toLowerCase().includes(query)
    )
  }, [transformedCoursesData, debouncedSearchQuery])

  const filteredCategoriesData = useMemo(() => {
    if (!debouncedSearchQuery) return transformedCategoriesData

    const query = debouncedSearchQuery.toLowerCase()
    return transformedCategoriesData.filter(category =>
      category.name.toLowerCase().includes(query) ||
      category.description?.toLowerCase().includes(query)
    )
  }, [transformedCategoriesData, debouncedSearchQuery])

  // Loading and error states
  const isLoading = selectedTab === 'courses' ? isLoadingCourses : isLoadingCategories
  const error = selectedTab === 'courses' ? coursesError : categoriesError

  // Current tab data
  const currentTabData = selectedTab === 'courses' ? filteredCoursesData : filteredCategoriesData

  return {
    // Tab management
    selectedTab,
    setSelectedTab,
    tabs,

    // Search management
    searchQuery,
    setSearchQuery,

    // Filter management
    filterState,
    setFilterState,

    // Data
    coursesData: filteredCoursesData,
    categoriesData: filteredCategoriesData,
    currentTabData,

    // States
    isLoading,
    error,

    // Raw data
    rawCoursesData: coursesData,
    rawCategoriesData: categoriesData,

    // Context values
    ...context,
  }
}