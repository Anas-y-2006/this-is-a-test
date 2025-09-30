import { type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import {
  CoursePageProvider,
  useCoursePageContext,
} from '../contexts/CoursePageContext'
import { ConfirmationModal } from '@/components/shared/ConfirmationModal'

interface CoursePageWrapperProps {
  children: ReactNode
}

function CourseModals() {
  const { t } = useTranslation()

  const {
    deleteConfirmationModal,
    deleteCourseModalData,
    deleteCategoryModalData,
    handleConfirmDeleteCourse,
    handleConfirmDeleteCategory,
    isLoadingDeleteCourse,
    isLoadingDeleteCategory,
  } = useCoursePageContext()

  // Determine which entity is being deleted and show appropriate modal
  const isDeleting = deleteCourseModalData.courseId || deleteCategoryModalData.categoryId
  const isDeletingCourse = !!deleteCourseModalData.courseId
  const isDeletingCategory = !!deleteCategoryModalData.categoryId

  const handleConfirm = isDeletingCourse
    ? handleConfirmDeleteCourse
    : handleConfirmDeleteCategory

  const getModalTitle = () => {
    if (isDeletingCourse) {
      return t('courses.modals.deleteCourse.title')
    }
    return t('courses.categories.modals.deleteCategory.title')
  }

  const getModalDescription = () => {
    if (isDeletingCourse) {
      return t('courses.modals.deleteCourse.description')
    }
    return t('courses.categories.modals.deleteCategory.description')
  }

  return (
    <>
      {/* Delete Confirmation Modal */}
      <ConfirmationModal
        open={deleteConfirmationModal.isOpen && !!isDeleting}
        onClose={deleteConfirmationModal.close}
        onConfirm={handleConfirm}
        title={getModalTitle()}
        description={getModalDescription()}
        confirmText={t('common.delete')}
        cancelText={t('common.cancel')}
        isDestructive
        isLoading={isLoadingDeleteCourse || isLoadingDeleteCategory}
      />
    </>
  )
}

export function CoursePageWrapper({ children }: CoursePageWrapperProps) {
  return (
    <CoursePageProvider>
      {children}
      <CourseModals />
    </CoursePageProvider>
  )
}