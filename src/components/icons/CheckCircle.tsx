import type { IconProps } from './types'

export const CheckCircle: React.FC<IconProps> = ({
  size = 24,
  color = 'currentColor',
  className = '',
  ...props
}) => {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M0 10C0 4.47715 4.47715 0 10 0C15.5228 0 20 4.47715 20 10C20 15.5228 15.5228 20 10 20C4.47715 20 0 15.5228 0 10Z"
        fill="#1FC16B"
      />
      <path
        d="M15.0999 7.45324L8.72547 13.8201L4.8999 9.9996L6.17479 8.72642L8.72547 11.2737L13.825 6.18005L15.0999 7.45324Z"
        fill="white"
      />
    </svg>
  )
}
