import { useNavigate, useParams } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'
import { Loader2 } from 'lucide-react'
import { ClassEditStepper } from '../stepper/ClassEditStepper'
import { useClass } from '../../api'
import { Container } from '@/components/shared/Container'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'

export function ClassEditPage() {
  const navigate = useNavigate()
  const { classId } = useParams({ from: '/_dashboard/classes/$classId/edit/' })
  const { t } = useTranslation()

  const {
    data: classData,
    isLoading,
    error,
  } = useClass(classId, { enabled: !!classId })

  const handleSuccess = () => {
    // Navigate back to classes list
    navigate({ to: '/classes' })
  }

  const handleCancel = () => {
    navigate({ to: '/classes' })
  }

  // Loading state
  if (isLoading) {
    return (
      <Container className="max-w-6xl h-full my-4">
        <div className="flex items-center justify-center h-64">
          <div className="flex flex-col items-center gap-4">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="text-sm text-muted-foreground">
              {t('common.loading')}...
            </p>
          </div>
        </div>
      </Container>
    )
  }

  // Error state
  if (error || !classData) {
    return (
      <Container className="max-w-6xl h-full my-4">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <p className="text-lg font-medium text-red-600 mb-2">
              {t('classes.errors.notFound')}
            </p>
            <p className="text-sm text-muted-foreground mb-4">
              {t('classes.errors.notFoundDescription')}
            </p>
            <button
              onClick={() => navigate({ to: '/classes' })}
              className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90"
            >
              {t('classes.actions.backToList')}
            </button>
          </div>
        </div>
      </Container>
    )
  }

  return (
    <Container className="max-w-6xl h-full my-4">
      <Breadcrumb dir="rtl" className="mb-3 rtl:ml-auto ltr:mr-auto">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbPage className="text-lg font-bold">
              {t('classes.breadcrumb.classes')}
            </BreadcrumbPage>
          </BreadcrumbItem>
          <BreadcrumbSeparator className="rtl:rotate-180" />
          <BreadcrumbItem>
            <BreadcrumbPage className="text-lg font-light">
              {t('classes.breadcrumb.editClass')}
            </BreadcrumbPage>
          </BreadcrumbItem>
          {/* <BreadcrumbSeparator className="rtl:rotate-180" />
          <BreadcrumbItem>
            <BreadcrumbPage className="text-lg font-light">
              {classData.className}
            </BreadcrumbPage>
          </BreadcrumbItem> */}
        </BreadcrumbList>
      </Breadcrumb>

      {/* Stepper wrapped in Container for centering */}
      <ClassEditStepper
        classData={classData}
        onSuccess={handleSuccess}
        onCancel={handleCancel}
      />
    </Container>
  )
}
