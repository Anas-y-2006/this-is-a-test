import { Loader2 } from 'lucide-react'
import { Container } from './Container'

const LoadingScreen = () => {
  return (
    <Container className="h-full">
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <div className="text-sm text-gray-500">
            <Loader2 className="animate-spin" />
          </div>
        </div>
      </div>
    </Container>
  )
}

export default LoadingScreen
