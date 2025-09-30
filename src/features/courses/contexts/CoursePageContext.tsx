import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from 'react'
import { useNavigate } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'
import { showErrorToast, showSuccessToast } from '@/lib/toast'
import {
  useDeleteCourse,
  useDeleteCategory,
} from '../api'
import {
  useCreateCourseModal,
  useDeleteConfirmationModal,
} from '@/hooks/useGenericModal'

interface CourseModalData {
  courseId: string
  courseName: string
}

interface CategoryModalData {
  categoryId: string
  categoryName: string
}

interface CoursePageContextValue {
  // Modal data states
  deleteCourseModalData: CourseModalData
  deleteCategoryModalData: CategoryModalData

  // Modal controls
  createCourseModal: ReturnType<typeof useCreateCourseModal>
  deleteConfirmationModal: ReturnType<typeof useDeleteConfirmationModal>

  // Course action handlers
  handleEditCourse: (id: string) => void
  handleCreateCourse: () => void
  handleDeleteCourse: (id: string, courseName?: string) => void
  handleConfirmDeleteCourse: () => Promise<void>

  // Category action handlers
  handleEditCategory: (id: string) => void
  handleCreateCategory: () => void
  handleDeleteCategory: (id: string, categoryName?: string) => void
  handleConfirmDeleteCategory: () => Promise<void>

  // Loading states
  isLoadingDeleteCourse: boolean
  isLoadingDeleteCategory: boolean
}

const CoursePageContext = createContext<CoursePageContextValue | undefined>(
  undefined,
)

interface CoursePageProviderProps {
  children: ReactNode
}

export function CoursePageProvider({ children }: CoursePageProviderProps) {
  const navigate = useNavigate()
  const { t } = useTranslation()

  // API hooks
  const deleteCourseMutation = useDeleteCourse()
  const deleteCategoryMutation = useDeleteCategory()

  // Modal hooks
  const createCourseModal = useCreateCourseModal()
  const deleteConfirmationModal = useDeleteConfirmationModal()

  // Modal data states
  const [deleteCourseModalData, setDeleteCourseModalData] = useState<CourseModalData>({
    courseId: '',
    courseName: '',
  })

  const [deleteCategoryModalData, setDeleteCategoryModalData] = useState<CategoryModalData>({
    categoryId: '',
    categoryName: '',
  })

  // Course action handlers
  const handleEditCourse = (id: string) => {
    navigate({ to: `/courses/${id}/edit` })
  }

  const handleCreateCourse = () => {
    createCourseModal.open()
  }

  const handleDeleteCourse = (id: string, courseName = '') => {
    setDeleteCourseModalData({
      courseId: id,
      courseName,
    })
    deleteConfirmationModal.open()
  }

  const handleConfirmDeleteCourse = async () => {
    try {
      await deleteCourseMutation.mutateAsync(Number(deleteCourseModalData.courseId))
      deleteConfirmationModal.close()
      showSuccessToast(t('courses.notifications.deleteSuccess'))

      // Reset modal data
      setDeleteCourseModalData({
        courseId: '',
        courseName: '',
      })
    } catch (error) {
      console.error('Failed to delete course:', error)
      showErrorToast(t('courses.notifications.deleteError'))
    }
  }

  // Category action handlers
  const handleEditCategory = (id: string) => {
    navigate({ to: `/courses/categories/${id}/edit` })
  }

  const handleCreateCategory = () => {
    navigate({ to: '/courses/categories/create' })
  }

  const handleDeleteCategory = (id: string, categoryName = '') => {
    setDeleteCategoryModalData({
      categoryId: id,
      categoryName,
    })
    deleteConfirmationModal.open()
  }

  const handleConfirmDeleteCategory = async () => {
    try {
      await deleteCategoryMutation.mutateAsync(Number(deleteCategoryModalData.categoryId))
      deleteConfirmationModal.close()
      showSuccessToast(t('courses.notifications.deleteCategorySuccess'))

      // Reset modal data
      setDeleteCategoryModalData({
        categoryId: '',
        categoryName: '',
      })
    } catch (error) {
      console.error('Failed to delete category:', error)
      showErrorToast(t('courses.notifications.deleteCategoryError'))
    }
  }

  const contextValue: CoursePageContextValue = {
    // Modal data states
    deleteCourseModalData,
    deleteCategoryModalData,

    // Modal controls
    createCourseModal,
    deleteConfirmationModal,

    // Course action handlers
    handleEditCourse,
    handleCreateCourse,
    handleDeleteCourse,
    handleConfirmDeleteCourse,

    // Category action handlers
    handleEditCategory,
    handleCreateCategory,
    handleDeleteCategory,
    handleConfirmDeleteCategory,

    // Loading states
    isLoadingDeleteCourse: deleteCourseMutation.isPending,
    isLoadingDeleteCategory: deleteCategoryMutation.isPending,
  }

  return (
    <CoursePageContext.Provider value={contextValue}>
      {children}
    </CoursePageContext.Provider>
  )
}

export function useCoursePageContext() {
  const context = useContext(CoursePageContext)
  if (context === undefined) {
    throw new Error(
      'useCoursePageContext must be used within a CoursePageProvider',
    )
  }
  return context
}