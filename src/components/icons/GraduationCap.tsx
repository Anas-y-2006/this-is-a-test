import type { IconProps } from './types'

export const GraduationCap = ({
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
        d="M10 3.75L2.5 8.125L10 12.5L16.25 8.85419V13.4375H17.5V8.125L10 3.75ZM4.99939 10.9316V13.7501C6.13965 15.2681 7.95507 16.2501 9.99987 16.2501C12.0446 16.2501 13.8601 15.2681 15.0003 13.7501L15.0001 10.9321L10.0002 13.8487L4.99939 10.9316Z"
        fill="#5C5C5C"
      />
    </svg>
  )
}

export default GraduationCap
