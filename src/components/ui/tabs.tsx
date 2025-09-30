import { Button } from './button'

interface ITabsProps {
  tabs: Array<{
    label: string
    onClick: () => void
    isDisabled?: boolean
    isSelected?: boolean
  }>
}

const Tabs = ({ tabs }: ITabsProps) => {
  return (
    <div className="inline-flex w-fit rounded-md overflow-hidden">
      {tabs.map((tab, index) => (
        <Button
          key={index}
          variant="outline"
          className={`
            rounded-none focus-visible:z-10 cursor-pointer hover:bg-[#F7F7F7]
            ${index === 0 ? 'rounded-s-md border-e-0' : ''}
            ${index === tabs.length - 1 ? 'rounded-e-md' : 'border-e-0'}
            ${tab.isSelected ? 'bg-[#F7F7F7] text-[#171717]' : 'bg-white text-[#5C5C5C]'}
          `}
          onClick={tab.onClick}
          disabled={tab.isDisabled}
        >
          {tab.label}
        </Button>
      ))}
    </div>
  )
}

export default Tabs
