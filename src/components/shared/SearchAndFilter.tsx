import { FilterIcon } from 'lucide-react'
import { Button, Input } from '@/components/ui'


interface SearchAndFilterProps {
  placeholder: string
  buttonText: string
}

export const SearchAndFilter = ({
  placeholder,
  buttonText,
}: SearchAndFilterProps) => {
  return (
    <div className="flex items-center justify-end gap-3">
      <div className="w-[241px] h-[38px]">
        <div className="flex items-center w-full">
          <Input
            className="h-[38px] border-[#2f2b3d38] bg-white rounded-md"
            placeholder={placeholder}
          />
        </div>
      </div>
      <Button
        variant="outline"
        className="bg-white border-[#005e7561] text-[#005e75]"
      >
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">{buttonText}</span>
          <FilterIcon className="w-4 h-4" />
        </div>
      </Button>
    </div>
  )
}
