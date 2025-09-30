import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '../ui'

interface IHeaderBreadcrumbProps {
  breadcrumbs: string[]
}

const HeaderBreadcrumb = ({ breadcrumbs }: IHeaderBreadcrumbProps) => {
  return (
    <Breadcrumb dir="rtl" className="mb-4 rtl:ml-auto ltr:mr-auto">
      <BreadcrumbList>
        {breadcrumbs.map((crumb, index) => (
          <BreadcrumbItem key={index}>
            <BreadcrumbPage
              className={`text-lg ${
                index === breadcrumbs.length - 1
                  ? 'font-light text-[#5C5C5C]'
                  : 'font-bold'
              }`}
            >
              {crumb}
            </BreadcrumbPage>

            {index < breadcrumbs.length - 1 && (
              <BreadcrumbSeparator className="rtl:rotate-180" />
            )}
          </BreadcrumbItem>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  )
}

export default HeaderBreadcrumb
