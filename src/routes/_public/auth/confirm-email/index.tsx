import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_public/auth/confirm-email/')({
  component: ConfirmEmail,
})

function ConfirmEmail() {
  return <div>ConfirmEmail</div>
}
