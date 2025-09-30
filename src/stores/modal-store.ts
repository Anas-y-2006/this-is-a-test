import { create } from 'zustand'
import { devtools } from 'zustand/middleware'

const MODAL_IDS = {
  ADD_STUDENT: 'add-student-modal',
  CREATE_COURSE: 'create-course-modal',
  DELETE_CONFIRMATION: 'delete-confirmation-modal',
  DELETE_CLASS: 'delete-class-modal',
  APPROVE_GRADES: 'approve-grades-modal',
  EDIT_PROFILE: 'edit-profile-modal',
  IMAGE_CROP: 'image-crop-modal',
  NO_STUDENTS_ALERT: 'no-students-alert-modal',
  MOVE_STUDENT: 'move-student-modal',
} as const

type ModalId = (typeof MODAL_IDS)[keyof typeof MODAL_IDS]

interface ModalState {
  isOpen: boolean
  timestamp: number
}

interface ModalStore {
  modals: Partial<Record<ModalId, ModalState>>

  openModal: (modalId: ModalId) => void
  closeModal: (modalId: ModalId) => void
  closeAllModals: () => void
  toggleModal: (modalId: ModalId) => void

  isModalOpen: (modalId: ModalId) => boolean
}

export const useModalStore = create<ModalStore>()(
  devtools(
    (set, get) => ({
      modals: {},

      openModal: (modalId) =>
        set(
          (state) => ({
            modals: {
              ...state.modals,
              [modalId]: {
                isOpen: true,
                timestamp: Date.now(),
              },
            },
          }),
          false,
          `openModal: ${modalId}`,
        ),

      closeModal: (modalId) =>
        set(
          (state) => ({
            modals: {
              ...state.modals,
              [modalId]: {
                ...state.modals[modalId],
                isOpen: false,
              },
            },
          }),
          false,
          `closeModal: ${modalId}`,
        ),

      closeAllModals: () =>
        set(
          (state) => {
            const updatedModals = { ...state.modals }
            Object.keys(updatedModals).forEach((modalId) => {
              if (updatedModals[modalId as ModalId]) {
                updatedModals[modalId as ModalId] = {
                  ...updatedModals[modalId as ModalId]!,
                  isOpen: false,
                }
              }
            })
            return { modals: updatedModals }
          },
          false,
          'closeAllModals',
        ),

      toggleModal: (modalId) => {
        const currentModal = get().modals[modalId]
        const isCurrentlyOpen = currentModal?.isOpen || false

        if (isCurrentlyOpen) {
          get().closeModal(modalId)
        } else {
          get().openModal(modalId)
        }
      },

      isModalOpen: (modalId) => {
        const modal = get().modals[modalId]
        return modal?.isOpen || false
      },
    }),
    { name: 'modal-store' },
  ),
)

export function createModalHook(modalId: ModalId) {
  return () => {
    const openModal = useModalStore((state) => state.openModal)
    const closeModal = useModalStore((state) => state.closeModal)
    const toggleModal = useModalStore((state) => state.toggleModal)
    const isOpen = useModalStore((state) => state.isModalOpen(modalId))

    return {
      isOpen,
      open: () => openModal(modalId),
      close: () => closeModal(modalId),
      toggle: () => toggleModal(modalId),
    }
  }
}

export { MODAL_IDS }
export type { ModalId }
