import { useMutation, useQueryClient } from '@tanstack/react-query'
import { CLASSES_ENDPOINTS } from '../constants'
import { classKeys } from './useClasses'
import type { ClassDetailResponseDto, CreateClassInputDto } from '../types'
import api from '@/lib/api'

const transformScheduleData = (data: CreateClassInputDto): any => {
  // Transform schedule items from strings to API format with Pascal case
  const transformedSchedule = data.schedule.map((item) => {
    if (typeof item === 'string') {
      // Parse "saturday:13:00-14:00" format
      const colonIndex = item.indexOf(':')
      const day = item.substring(0, colonIndex)
      const timeRange = item.substring(colonIndex + 1)
      const [startTime, endTime] = timeRange.split('-')
      return { Day: day, StartTime: startTime, EndTime: endTime }
    }
    return { Day: item.day, StartTime: item.startTime, EndTime: item.endTime }
  })

  // Transform all properties to Pascal case for API
  return {
    ClassName: data.className,
    SemesterId: data.semesterId,
    CourseIds: data.courseIds,
    LevelIds: data.levelIds,
    TeacherId: data.teacherId,
    AcademicSupervisorId: data.academicSupervisorId,
    AdministrativeSupervisorId: data.administrativeSupervisorId,
    MaxStudents: data.maxStudents,
    AgeRestrictionFrom: data.ageRestrictionFrom,
    AgeRestrictionTo: data.ageRestrictionTo,
    AllowedGender: data.allowedGender,
    LearningMethod: data.learningMethod,
    WhatsAppGroupLink: data.whatsAppGroupLink,
    Notes: data.notes,
    RegistrationStartDate: data.registrationStartDate,
    RegistrationEndDate: data.registrationEndDate,
    Schedule: transformedSchedule,
  }
}

export const useCreateClass = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (
      data: CreateClassInputDto,
    ): Promise<ClassDetailResponseDto> => {
      const transformedData = transformScheduleData(data)
      const { data: response } = await api.post(
        CLASSES_ENDPOINTS.CREATE_CLASS,
        transformedData,
      )
      return response
    },
    onSuccess: () => {
      // Invalidate classes list to refetch
      queryClient.invalidateQueries({ queryKey: classKeys.lists() })
    },
  })
}
