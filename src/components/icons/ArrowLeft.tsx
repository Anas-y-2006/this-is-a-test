import type { IconProps } from './types'

export const ArrowLeft = ({
  size = 24,
  className = '',
  color = 'currentColor',
  ...props
}: IconProps) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      {...props}
    >
      <path
        d="M9.2045 9.99907L12.917 13.7116L11.8565 14.7721L7.0835 9.99907L11.8565 5.22607L12.917 6.28657L9.2045 9.99907Z"
        fill="#A4A4A4"
      />
    </svg>
  )
}

export default ArrowLeft
