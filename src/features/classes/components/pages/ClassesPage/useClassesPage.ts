import { useClassPageContext } from '../../../contexts/ClassPageContext'

export function useClassesPage() {
  const context = useClassPageContext()

  return {
    ...context,
  }
}
