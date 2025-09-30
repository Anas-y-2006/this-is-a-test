import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'
import { useNavigate } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'
import { showErrorToast, showSuccessToast } from '@/lib/toast'
import {
  useAddStudentToClass,
  useClassWhatsAppLink,
  useDeleteClass,
  useMoveStudent,
} from '../api'
import {
  useAddStudentModal,
  useApproveGradesModal,
  useDeleteClassModal,
  useMoveStudentModal,
} from '@/hooks/useGenericModal'

interface ClassModalData {
  classId: string
  className: string
}

interface MoveStudentModalData {
  classId: string
  studentId?: string
  enrollmentId?: string
}

interface ClassPageContextValue {
  // Modal data states
  deleteModalData: ClassModalData
  approveGradesModalData: ClassModalData
  addStudentModalData: ClassModalData
  moveStudentModalData: MoveStudentModalData

  // Modal controls
  deleteClassModal: ReturnType<typeof useDeleteClassModal>
  approveGradesModal: ReturnType<typeof useApproveGradesModal>
  addStudentModal: ReturnType<typeof useAddStudentModal>
  moveStudentModal: ReturnType<typeof useMoveStudentModal>

  // Action handlers
  handleEdit: (id: string) => void
  handleAddStudent: (id: string, className?: string) => void
  handleApproveGrades: (id: string, className?: string) => void
  handleCopyWhatsAppLink: (id: string) => void
  handleDelete: (id: string, className?: string) => void
  handleMoveStudent: (
    classId: string,
    studentId?: string,
    enrollmentId?: string,
  ) => void
  handleMoveStudentSave: (data: {
    studentId: string
    enrollmentId: string
    targetClassId: number
  }) => Promise<void>

  // Loading states
  isLoadingWhatsApp: boolean
  isLoadingMoveStudent: boolean
}

const ClassPageContext = createContext<ClassPageContextValue | undefined>(
  undefined,
)

interface ClassPageProviderProps {
  children: ReactNode
}

export function ClassPageProvider({ children }: ClassPageProviderProps) {
  const navigate = useNavigate()
  const { t } = useTranslation()

  // WhatsApp link state
  const [whatsAppClassId, setWhatsAppClassId] = useState<string | null>(null)

  // API hooks
  const deleteClassMutation = useDeleteClass()
  const addStudentMutation = useAddStudentToClass()
  const moveStudentMutation = useMoveStudent()

  const {
    data: whatsAppLinkData,
    isLoading: isLoadingWhatsApp,
    error: whatsAppError,
  } = useClassWhatsAppLink(whatsAppClassId || '', {
    enabled: !!whatsAppClassId,
  })

  // Modal hooks
  const deleteClassModal = useDeleteClassModal()
  const approveGradesModal = useApproveGradesModal()
  const addStudentModal = useAddStudentModal()
  const moveStudentModal = useMoveStudentModal()

  // Modal data states
  const [deleteModalData, setDeleteModalData] = useState<ClassModalData>({
    classId: '',
    className: '',
  })

  const [approveGradesModalData, setApproveGradesModalData] =
    useState<ClassModalData>({
      classId: '',
      className: '',
    })

  const [addStudentModalData, setAddStudentModalData] =
    useState<ClassModalData>({
      classId: '',
      className: '',
    })

  const [moveStudentModalData, setMoveStudentModalData] =
    useState<MoveStudentModalData>({
      classId: '',
      studentId: undefined,
      enrollmentId: undefined,
    })

  // Action handlers
  const handleEdit = (id: string) => {
    navigate({ to: `/classes/${id}/edit` })
  }

  const handleAddStudent = (id: string, className = '') => {
    setAddStudentModalData({
      classId: id,
      className,
    })
    addStudentModal.open()
  }

  const handleApproveGrades = (id: string, className = '') => {
    setApproveGradesModalData({
      classId: id,
      className,
    })
    approveGradesModal.open()
  }

  const handleCopyWhatsAppLink = async (id: string) => {
    setWhatsAppClassId(id)
  }

  const handleDelete = (id: string, className = '') => {
    setDeleteModalData({
      classId: id,
      className,
    })
    deleteClassModal.open()
  }

  const handleMoveStudent = (
    classId: string,
    studentId?: string,
    enrollmentId?: string,
  ) => {
    setMoveStudentModalData({
      classId,
      studentId,
      enrollmentId,
    })
    moveStudentModal.open()
  }

  // Move student save handler
  const handleMoveStudentSave = async (data: {
    studentId: string
    enrollmentId: string
    targetClassId: number
  }) => {
    try {
      await moveStudentMutation.mutateAsync({
        classId: moveStudentModalData.classId,
        studentId: data.studentId,
        enrollmentId: data.enrollmentId,
        targetClassId: data.targetClassId,
      })

      moveStudentModal.close()
      showSuccessToast(t('classes.notifications.moveStudentSuccess'))

      // Reset modal data
      setMoveStudentModalData({
        classId: '',
        studentId: undefined,
        enrollmentId: undefined,
      })
    } catch (error) {
      console.error('Failed to move student:', error)
      showErrorToast(t('classes.notifications.moveStudentError'))
    }
  }

  // WhatsApp link effect
  useEffect(() => {
    if (whatsAppLinkData && whatsAppClassId) {
      const copyToClipboard = async () => {
        try {
          await navigator.clipboard.writeText(
            whatsAppLinkData.whatsAppLink || '',
          )
          showSuccessToast(t('classes.notifications.whatsAppLinkCopied'))
        } catch (error) {
          console.error('Failed to copy WhatsApp link:', error)
          showErrorToast(t('classes.notifications.whatsAppLinkError'))
        } finally {
          setWhatsAppClassId(null)
        }
      }
      copyToClipboard()
    }
  }, [whatsAppLinkData, whatsAppClassId, t])

  // WhatsApp error effect
  useEffect(() => {
    if (whatsAppError && whatsAppClassId) {
      showErrorToast(t('classes.notifications.whatsAppLinkError'))
      setWhatsAppClassId(null)
    }
  }, [whatsAppError, whatsAppClassId, t])

  const contextValue: ClassPageContextValue = {
    // Modal data states
    deleteModalData,
    approveGradesModalData,
    addStudentModalData,
    moveStudentModalData,

    // Modal controls
    deleteClassModal,
    approveGradesModal,
    addStudentModal,
    moveStudentModal,

    // Action handlers
    handleEdit,
    handleAddStudent,
    handleApproveGrades,
    handleCopyWhatsAppLink,
    handleDelete,
    handleMoveStudent,
    handleMoveStudentSave,

    // Loading states
    isLoadingWhatsApp,
    isLoadingMoveStudent: moveStudentMutation.isPending,
  }

  return (
    <ClassPageContext.Provider value={contextValue}>
      {children}
    </ClassPageContext.Provider>
  )
}

export function useClassPageContext() {
  const context = useContext(ClassPageContext)
  if (context === undefined) {
    throw new Error(
      'useClassPageContext must be used within a ClassPageProvider',
    )
  }
  return context
}
