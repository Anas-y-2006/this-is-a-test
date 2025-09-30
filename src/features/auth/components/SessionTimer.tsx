// TODO: Use timer later
import { useSessionMonitor } from '../hooks/useSessionMonitor'
import { useAuthStore } from '../stores'

export const SessionTimer: React.FC = () => {
  const { isAuthenticated } = useAuthStore()
  const { formattedTimeLeft, isExpiringSoon, extendSession } =
    useSessionMonitor()

  if (!isAuthenticated) return null

  return (
    <div
      className={`text-sm ${isExpiringSoon ? 'text-orange-600' : 'text-gray-500'}`}
    >
      <span>Session: {formattedTimeLeft}</span>
      {isExpiringSoon && (
        <button
          onClick={extendSession}
          className="ml-2 text-xs text-blue-600 underline hover:text-blue-800"
        >
          Extend
        </button>
      )}
    </div>
  )
}
