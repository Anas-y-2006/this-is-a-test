import React, { type ReactNode } from 'react'
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbLink,
} from '../ui'

export interface HeaderProps {
  title?: string
  breadcrumbs?: (
    | string
    | {
        text: string
        href: string
      }
  )[]
  description: string
  renderHeaderButton?: () => ReactNode
}

const HeaderComponent: React.FC<HeaderProps> = ({
  title,
  breadcrumbs,
  description,
  renderHeaderButton,
}) => {
  return (
    <div className="flex flex-row min-h-22 px-4 items-center justify-between w-full border-b">
      <div className="flex flex-col gap-1">
        <Breadcrumb dir="rtl" className="mb-0">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbPage className="text-lg font-medium text-foreground">
                {title}
              </BreadcrumbPage>
            </BreadcrumbItem>

            {breadcrumbs?.map((breadcrumb, index) => (
              <>
                <BreadcrumbSeparator className="rtl:rotate-180" />
                <BreadcrumbItem key={index}>
                  {typeof breadcrumb === 'string' ? (
                    <BreadcrumbPage className="text-lg font-normal text-muted-foreground">
                      {breadcrumb}
                    </BreadcrumbPage>
                  ) : (
                    <BreadcrumbLink
                      className="text-lg font-normal text-primary"
                      href={breadcrumb.href}
                    >
                      {breadcrumb.text}
                    </BreadcrumbLink>
                  )}
                </BreadcrumbItem>
              </>
            ))}
          </BreadcrumbList>
        </Breadcrumb>

        <p className="text-sm font-normal text-muted-foreground">
          {description}
        </p>
      </div>

      {renderHeaderButton?.()}
    </div>
  )
}

export const Header = React.memo(HeaderComponent)
