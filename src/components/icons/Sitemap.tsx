import type { IconProps } from './types'

export const Sitemap = ({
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
      <rect
        x="2.75"
        y="13.8906"
        width="5.5"
        height="5.5"
        rx="2"
        fill="#5C5C5C"
        stroke="#2F2B3D"
        stroke-opacity="0.9"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <rect
        x="13.75"
        y="13.8906"
        width="5.5"
        height="5.5"
        rx="2"
        fill="#5C5C5C"
        stroke="#2F2B3D"
        stroke-opacity="0.9"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <rect
        x="8.25"
        y="2.89062"
        width="5.5"
        height="5.5"
        rx="2"
        fill="#5C5C5C"
        stroke="#2F2B3D"
        stroke-opacity="0.9"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M5.5 13.8906V12.974C5.5 11.9614 6.32081 11.1406 7.33333 11.1406H14.6667C15.6792 11.1406 16.5 11.9614 16.5 12.974V13.8906"
        stroke="#2F2B3D"
        stroke-opacity="0.9"
        stroke-width="1.5"
        // fill="#5C5C5C"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M11.0001 8.39062V11.1406"
        stroke="#2F2B3D"
        stroke-opacity="0.9"
        fill="#5C5C5C"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  )
}

export default Sitemap
