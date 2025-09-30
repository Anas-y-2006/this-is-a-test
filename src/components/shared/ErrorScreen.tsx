import { useTranslation } from 'react-i18next'
import { Container } from './Container'
interface IErrorScreenProps {
  message?: string
}

const ErrorScreen = ({ message }: IErrorScreenProps) => {
  const { t } = useTranslation()
  return (
    <Container className="h-fit">
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="text-sm text-red-500">
            {message || t('classes.table.states.errorLoadingData')}
          </div>
        </div>
      </div>
    </Container>
  )
}
export default ErrorScreen
