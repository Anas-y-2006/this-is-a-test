import { useNavigate } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'
import { ClassCreationStepper } from '../stepper'
import { Container } from '@/components/shared/Container'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'

export function ClassCreationPage() {
  const navigate = useNavigate()
  const { t } = useTranslation()

  const handleSuccess = () => {
    // Navigate to classes list or class detail page
    navigate({ to: '/classes' })
  }

  const handleCancel = () => {
    navigate({ to: '/classes' })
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
              {t('classes.breadcrumb.createClass')}
            </BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* Stepper wrapped in Container for centering */}
      <ClassCreationStepper onSuccess={handleSuccess} onCancel={handleCancel} />
    </Container>
  )
}
