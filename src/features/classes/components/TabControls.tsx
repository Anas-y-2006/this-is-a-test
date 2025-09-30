import { useTranslation } from 'react-i18next'
import { ChevronDown, Plus } from 'lucide-react'
import { SearchIconInput } from '@/components/shared/SearchIconInput'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
  Button,
} from '@/components/ui'
import type { Tabs } from '../types'

interface TabControlsProps {
  selectedTab: Tabs
  searchQuery: string
  onSearchChange: (query: string) => void
  selectedWeek: string
  onWeekChange: (week: string) => void
}

const weeks = [
  'الاسبوع الاول',
  'الاسبوع الثاني',
  'الاسبوع الثالث',
  'الاسبوع الرابع',
  'الاسبوع الخامس',
  'الاسبوع السادس',
  'الاسبوع السابع',
  'الاسبوع الثامن',
]

export const TabControls = ({
  selectedTab,
  searchQuery,
  onSearchChange,
  selectedWeek,
  onWeekChange,
}: TabControlsProps) => {
  const { t, i18n } = useTranslation()
  const isRtl = i18n.language === 'ar'

  const renderControls = () => {
    switch (selectedTab) {
      case 'Lectures':
        return (
          <div className="flex gap-2.5">
            <SearchIconInput
              searchQuery={searchQuery}
              handleSearchChange={onSearchChange}
              searchPlaceholder={t('classes.lectures.search.placeholder')}
            />
            <DropdownMenu dir={isRtl ? 'rtl' : 'ltr'}>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="gap-2 border border-border">
                  {selectedWeek}
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuGroup>
                  {weeks.map((week) => (
                    <DropdownMenuItem
                      key={week}
                      onClick={() => onWeekChange(week)}
                    >
                      {week}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        )

      case 'Students':
        return (
          <SearchIconInput
            searchQuery={searchQuery}
            handleSearchChange={onSearchChange}
            searchPlaceholder={t('classes.students.search.placeholder')}
          />
        )

      case 'Exams':
        return null

      case 'Assignments':
        return (
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            {t('classes.assignments.actions.add')}
          </Button>
        )

      default:
        return null
    }
  }

  return <div className="flex items-center">{renderControls()}</div>
}
