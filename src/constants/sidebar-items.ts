import {
  RiGroup3Fill,
  RiGraduationCapFill,
  RiCalendarEventFill,
  RiQuestionnaireFill,
  RiBookShelfFill,
  RiSettings3Fill,
  RiHome5Fill,
} from 'react-icons/ri'

export const sidebarItems: Array<{
  title: string
  icon: any
  path: string
}> = [
  { title: 'navigation.home', icon: RiHome5Fill, path: '/' },
  { title: 'navigation.users', icon: RiGroup3Fill, path: '/users' },
  {
    title: 'navigation.semesters',
    icon: RiCalendarEventFill,
    path: '/semesters',
  },
  { title: 'navigation.classes', icon: RiGraduationCapFill, path: '/classes' },
  {
    title: 'navigation.courses.items.courses',
    icon: RiBookShelfFill,
    path: '/courses',
  },
  { title: 'navigation.exams', icon: RiQuestionnaireFill, path: '/exams' },
  {
    title: 'navigation.settings',
    icon: RiSettings3Fill,
    path: '/settings',
  },
]
