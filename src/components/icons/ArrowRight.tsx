import type { IconProps } from './types'

export const ArrowRight = ({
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
        d="M14.7955 9.99907L11.083 13.7116L12.1435 14.7721L16.9165 9.99907L12.1435 5.22607L11.083 6.28657L14.7955 9.99907Z"
        fill={color}
      />
    </svg>
  )
}

export default ArrowRight
