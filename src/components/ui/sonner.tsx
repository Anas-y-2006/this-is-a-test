import { Toaster as Sonner  } from 'sonner'
import type {ToasterProps} from 'sonner';

const Toaster = ({ ...props }: ToasterProps) => {
  return (
    <Sonner
      theme="light"
      position="top-center"
      className="toaster group"
      offset={20}
      {...props}
    />
  )
}

export { Toaster }
