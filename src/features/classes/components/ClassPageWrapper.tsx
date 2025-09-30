import { useState, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import {
  ClassPageProvider,
  useClassPageContext,
} from '../contexts/ClassPageContext'
import { AddStudentModal } from './modals/AddStudentModal'
import { MoveStudentToAnotherClass } from './modals/MoveStudentToAnotherClass'
import { ConfirmationModal } from '@/components/shared/ConfirmationModal'
import { useDeleteClass, useAddStudentToClass } from '../api'
import { showSuccessToast, showErrorToast } from '@/lib/toast'

interface ClassPageWrapperProps {
  children: ReactNode
}

function ClassModals() {
  const { t } = useTranslation()
  const [isApproving, setIsApproving] = useState(false)

  const {
    deleteClassModal,
    approveGradesModal,
    addStudentModal,
    moveStudentModal,
    deleteModalData,
    approveGradesModalData,
    addStudentModalData,
    moveStudentModalData,
    handleMoveStudentSave,
    isLoadingMoveStudent,
  } = useClassPageContext()

  const deleteClassMutation = useDeleteClass()
  const addStudentMutation = useAddStudentToClass()

  // Modal handlers
  const handleConfirmDelete = async () => {
    try {
      await deleteClassMutation.mutateAsync(deleteModalData.classId)
      showSuccessToast(t('classes.notifications.deleteSuccess'))
      deleteClassModal.close()
    } catch (error) {
      console.error('Failed to delete class:', error)
      showErrorToast(t('classes.notifications.deleteError'))
    }
  }

  const handleConfirmApproveGrades = async () => {
    setIsApproving(true)
    try {
      // TODO: Implement actual grades approval API call
      // await approveGradesMutation.mutateAsync(approveGradesModalData.classId)

      // Simulate API call for now
      await new Promise((resolve) => setTimeout(resolve, 1500))

      showSuccessToast(t('classes.notifications.approveGradesSuccess'))
      approveGradesModal.close()
    } catch (error) {
      console.error('Failed to approve grades:', error)
      showErrorToast(t('classes.notifications.approveGradesError'))
    } finally {
      setIsApproving(false)
    }
  }

  const handleAddStudentSave = async (studentData: {
    studentId: number
    courseId: number
    levelId: number
  }) => {
    try {
      await addStudentMutation.mutateAsync({
        ...studentData,
        classId: addStudentModalData.classId,
      })

      showSuccessToast(t('classes.notifications.addStudentSuccess'))
      addStudentModal.close()
    } catch (error) {
      console.error('Failed to add student:', error)
      showErrorToast(t('classes.notifications.addStudentError'))
    }
  }

  return (
    <>
      {/* Delete Class Modal */}
      <ConfirmationModal
        open={deleteClassModal.isOpen}
        onClose={deleteClassModal.close}
        onConfirm={handleConfirmDelete}
        title={t('classes.modals.deleteClass.title')}
        description={t('classes.modals.deleteClass.description')}
        confirmText={t('common.delete')}
        cancelText={t('common.cancel')}
        isDestructive
        isLoading={deleteClassMutation.isPending}
      />

      {/* Approve Grades Modal */}
      <ConfirmationModal
        open={approveGradesModal.isOpen}
        onClose={approveGradesModal.close}
        onConfirm={handleConfirmApproveGrades}
        title={t('classes.modals.approveGrades.title')}
        description={t('classes.modals.approveGrades.description')}
        confirmText={t('classes.actions.approveGrades')}
        cancelText={t('common.cancel')}
        isLoading={isApproving}
      />

      {/* Add Student Modal */}
      <AddStudentModal
        isOpen={addStudentModal.isOpen}
        onClose={addStudentModal.close}
        onSave={handleAddStudentSave}
        classId={addStudentModalData.classId}
        className={addStudentModalData.className}
        isLoading={addStudentMutation.isPending}
      />

      {/* Move Student Modal */}
      <MoveStudentToAnotherClass
        isOpen={moveStudentModal.isOpen}
        onClose={moveStudentModal.close}
        onSave={handleMoveStudentSave}
        currentClassId={moveStudentModalData.classId}
        studentId={moveStudentModalData.studentId}
        enrollmentId={moveStudentModalData.enrollmentId}
        isLoading={isLoadingMoveStudent}
      />
    </>
  )
}

export function ClassPageWrapper({ children }: ClassPageWrapperProps) {
  return (
    <ClassPageProvider>
      {children}
      <ClassModals />
    </ClassPageProvider>
  )
}
