import { useForm } from '@tanstack/react-form'
import { useTranslation } from 'react-i18next'
import type { CourseCategoryFormData } from '../types/category'
import { Modal } from '@/components/shared'
import { Input } from '@/components/ui'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

interface CategoryCreationModalProps {
  isOpen: boolean
  onSubmit: (data: CourseCategoryFormData) => void
  isLoading: boolean
  onClose: () => void
}

export const CategoryCreationModal = ({
  onClose,
  onSubmit,
  isLoading,
  isOpen,
}: CategoryCreationModalProps) => {
  const { t } = useTranslation()

  const form = useForm({
    defaultValues: {
      name: '',
      description: '',
    },
    onSubmit: async ({ value }) => {
      onSubmit(value)
    },
  })

  const handleAction = () => {
    form.handleSubmit()
  }

  const handleClose = () => {
    form.reset()
    onClose()
  }

  return (
    <Modal
      title={t('categories.modal.title')}
      actionButtonTitle={t('categories.modal.buttons.add')}
      cancelButtonTitle={t('common.cancel')}
      isOpen={isOpen}
      onClose={handleClose}
      onAction={handleAction}
      isLoading={isLoading}
    >
      <form
        onSubmit={(e) => {
          e.preventDefault()
          e.stopPropagation()
          form.handleSubmit()
        }}
      >
        <div className="flex flex-col gap-2.5 w-full">
          <form.Field
            name="name"
            validators={{
              onChange: ({ value }) => {
                if (!value || value.trim().length === 0) {
                  return t('categories.modal.input.errors.required')
                }
                if (value.trim().length < 2) {
                  return t('categories.modal.input.errors.minimum')
                }
                return undefined
              },
            }}
          >
            {(field) => (
              <>
                <Label
                  htmlFor="category-name"
                  className="font-['IBM_Plex_Sans_Arabic',_Helvetica] text-[rgba(47,43,61,0.9)] text-[15px] tracking-[0px] leading-[22px] font-normal"
                >
                  {t('categories.modal.input.label')}
                </Label>

                <Input
                  id="category-name"
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  onBlur={field.handleBlur}
                  placeholder={t('categories.modal.input.placeholder')}
                  className="flex items-center p-2.5 w-full bg-white rounded-lg border border-solid border-[#d7d7d7] font-['IBM_Plex_Sans_Arabic',_Helvetica] text-[#2f2b3de6] text-[15px] tracking-[0px] leading-[22px] font-normal"
                />

                {field.state.meta.errors && (
                  <span className="text-red-500 text-sm font-['IBM_Plex_Sans_Arabic',_Helvetica]">
                    {field.state.meta.errors[0]}
                  </span>
                )}
              </>
            )}
          </form.Field>
        </div>

        <div className="flex flex-col gap-2 w-full">
          <form.Field
            name="description"
            validators={{
              onChange: ({ value }) => {
                if (value && value.length > 500) {
                  return t('categories.modal.textarea.errors.maximum')
                }
                return undefined
              },
            }}
          >
            {(field) => (
              <>
                <Label
                  htmlFor="category-description"
                  className="w-full font-['IBM_Plex_Sans_Arabic',_Helvetica] text-[rgba(47,43,61,0.9)] text-[15px] tracking-[0px] leading-[22px] font-normal"
                >
                  {t('categories.modal.textarea.label')}
                </Label>

                <Textarea
                  id="category-description"
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  onBlur={field.handleBlur}
                  placeholder={t('categories.modal.textarea.placeholder')}
                  className="min-h-20 p-2.5 w-full bg-white rounded-lg border border-solid border-[#d7d7d7] font-['IBM_Plex_Sans_Arabic',_Helvetica] text-[#2f2b3d66] text-[15px] tracking-[0px] leading-[22px] font-normal"
                />

                {field.state.meta.errors && (
                  <span className="text-red-500 text-sm font-['IBM_Plex_Sans_Arabic',_Helvetica]">
                    {field.state.meta.errors[0]}
                  </span>
                )}
              </>
            )}
          </form.Field>
        </div>
      </form>
    </Modal>
  )
}
