import type { ModalId } from '@/stores'
import { createModalHook } from '@/stores'

export const useGenericModal = (modalId: ModalId) => {
  const modalHook = createModalHook(modalId)
  return modalHook()
}

export const useAddStudentModal = () => useGenericModal('add-student-modal')
export const useMoveStudentModal = () => useGenericModal('move-student-modal')
export const useCreateCourseModal = () => useGenericModal('create-course-modal')
export const useDeleteConfirmationModal = () =>
  useGenericModal('delete-confirmation-modal')
export const useDeleteClassModal = () => useGenericModal('delete-class-modal')
export const useApproveGradesModal = () => useGenericModal('approve-grades-modal')
export const useEditProfileModal = () => useGenericModal('edit-profile-modal')
export const useImageCropModal = () => useGenericModal('image-crop-modal')
export const useNoStudentsAlertModal = () => useGenericModal('no-students-alert-modal')
