import { Loader2, X } from 'lucide-react'
import { Button } from '../ui'
import { Dialog, DialogContent, DialogTitle } from '../ui/dialog'

import type { ReactNode } from 'react'

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  onAction?: () => void
  actionButtonTitle: string
  actionButtonVariant?:
    | 'link'
    | 'default'
    | 'destructive'
    | 'outline'
    | 'secondary'
    | 'ghost'
    | null
    | undefined
  cancelButtonTitle: string
  title: string
  children: ReactNode
  isLoading: boolean
}

export const Modal = ({
  isOpen,
  onClose,
  onAction,
  actionButtonTitle,
  cancelButtonTitle,
  actionButtonVariant = 'default',
  title,
  children,
  isLoading,
}: ModalProps) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl w-[95vw] max-h-[95vh] [&>button:last-child]:hidden p-0">
        <DialogTitle className="sr-only">{title}</DialogTitle>
        <div className="flex flex-col h-full max-h-[95vh] relative">
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="absolute -top-4 -right-4 w-10 h-10 p-0 bg-white hover:bg-gray-100 rounded-lg shadow-md z-50"
          >
            <X className="w-4 h-4 " />
          </Button>

          <div className="flex items-center p-6">
            <h2 className="text-lg font-medium text-[#2f2b3de6] ">{title}</h2>
          </div>

          <div className="flex flex-col gap-4 py-1 px-6 flex-1 overflow-hidden">
            {children}

            <div className="flex justify-end gap-3 py-4">
              <Button
                variant="outline"
                onClick={onClose}
                className="px-6 py-2  text-[#005e75] bg-[#005E75]/20 hover:bg-[#005e7508]"
              >
                {cancelButtonTitle}
              </Button>

              {onAction && (
                <Button
                  variant={actionButtonVariant}
                  onClick={onAction}
                  disabled={isLoading}
                  className="px-6 py-2 bg-[#005e75] hover:bg-[#004a5c] text-white"
                >
                  {isLoading ? (
                    <Loader2 className="animate-spin" />
                  ) : (
                    actionButtonTitle
                  )}
                </Button>
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
