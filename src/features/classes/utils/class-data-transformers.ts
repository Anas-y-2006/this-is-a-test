import type { ClassDetailResponseDto, UpdateClassRequestDto, ScheduleItemDto } from '../types'
import type { ClassCreationData } from '../types/class-creation'

/**
 * Converts API response data to form data for the stepper
 */
export function transformApiToFormData(
  classData: ClassDetailResponseDto,
): ClassCreationData {
  // Parse schedule from API format - can be either string format or object format
  const scheduleMap = new Map<string, { startTime: string; endTime: string }>()
  
  classData.schedule?.forEach((scheduleItem) => {
    if (typeof scheduleItem === 'string') {
      // Handle string format: "Monday:09:00-11:00"
      const [day, timeRange] = scheduleItem.split(':')
      const [startTime, endTime] = timeRange.split('-')
      scheduleMap.set(day, { startTime, endTime })
    } else if (scheduleItem && typeof scheduleItem === 'object') {
      // Handle object format: { day: "Saturday", startTime: "09:00", endTime: "10:00" }
      const { day, startTime, endTime } = scheduleItem as ScheduleItemDto
      if (day && startTime && endTime) {
        scheduleMap.set(day, { startTime, endTime })
      }
    }
  })

  // Create schedule array with all days matching SchedulePicker format
  const daysOfWeek = [
    { fullName: 'Saturday', key: 'saturday' },
    { fullName: 'Sunday', key: 'sunday' },
    { fullName: 'Monday', key: 'monday' },
    { fullName: 'Tuesday', key: 'tuesday' },
    { fullName: 'Wednesday', key: 'wednesday' },
    { fullName: 'Thursday', key: 'thursday' },
    { fullName: 'Friday', key: 'friday' },
  ]
  
  const schedule = daysOfWeek.map(({ fullName, key }) => {
    const timeSlot = scheduleMap.get(fullName)
    return {
      day: key, // Use lowercase key for SchedulePicker
      enabled: !!timeSlot,
      timeSlot: timeSlot || { startTime: '', endTime: '' }
    }
  })

  // Map API values to form values
  const mapAllowedGender = (apiValue: string | null) => {
    switch (apiValue?.toLowerCase()) {
      case 'mixed': return 'both'
      case 'male': return 'male' 
      case 'female': return 'female'
      default: return 'both'
    }
  }

  const mapLearningMethod = (apiValue: string | null) => {
    switch (apiValue?.toLowerCase()) {
      case 'inperson': return 'in_person'
      case 'online': return 'online'
      default: return 'in_person'
    }
  }

  return {
    // Step 1: Class Information
    className: classData.className || '',
    semesterId: classData.semester?.id || '',
    courseIds: classData.courses?.map(course => course.id || '') || [],
    hasLevels: (classData.levels && classData.levels.length > 0) || false,
    levelIds: classData.levels?.map(level => level.id || '') || [],
    teacherId: classData.teacher?.id || '',
    academicSupervisorId: classData.academicSupervisor?.id || '',
    administrativeSupervisorId: classData.administrativeSupervisor?.id || '',
    notes: '', // Not available in API response

    // Step 2: Class Settings
    maxStudents: classData.maxStudents || 50,
    allowedGender: mapAllowedGender(classData.allowedGender),
    learningMethod: mapLearningMethod(classData.learningMethod),
    ageRestrictionFrom: classData.ageRestrictionFrom || undefined,
    ageRestrictionTo: classData.ageRestrictionTo || undefined,
    registrationStartDate: '', // Not available in API response
    registrationEndDate: '', // Not available in API response
    whatsAppGroupLink: classData.whatsAppGroupLink || '',
    schedule,
  }
}

/**
 * Converts form data to update request format for the API
 */
export function transformFormToUpdateData(
  formData: ClassCreationData,
): UpdateClassRequestDto {
  // Map lowercase day keys back to proper case for API
  const dayKeyToFullName: Record<string, string> = {
    'saturday': 'Saturday',
    'sunday': 'Sunday', 
    'monday': 'Monday',
    'tuesday': 'Tuesday',
    'wednesday': 'Wednesday',
    'thursday': 'Thursday',
    'friday': 'Friday',
  }

  // Convert schedule back to API format (objects, not strings)
  const schedule = formData.schedule
    .filter((day) => day.enabled && day.timeSlot?.startTime && day.timeSlot?.endTime)
    .map((day) => {
      const fullDayName = dayKeyToFullName[day.day] || day.day
      return {
        day: fullDayName,
        startTime: day.timeSlot!.startTime,
        endTime: day.timeSlot!.endTime,
      }
    })

  // Map form values back to API values
  const mapAllowedGenderToApi = (formValue: string) => {
    switch (formValue) {
      case 'both': return 'Mixed'
      case 'male': return 'Male'
      case 'female': return 'Female'
      default: return 'Mixed'
    }
  }

  const mapLearningMethodToApi = (formValue: string) => {
    switch (formValue) {
      case 'in_person': return 'InPerson'
      case 'online': return 'Online'
      default: return 'InPerson'
    }
  }

  return {
    className: formData.className,
    semesterId: formData.semesterId || null,
    teacherId: formData.teacherId || null,
    academicSupervisorId: formData.academicSupervisorId || null,
    administrativeSupervisorId: formData.administrativeSupervisorId || null,
    maxStudents: formData.maxStudents,
    ageRestrictionFrom: formData.ageRestrictionFrom || null,
    ageRestrictionTo: formData.ageRestrictionTo || null,
    allowedGender: mapAllowedGenderToApi(formData.allowedGender) || null,
    learningMethod: mapLearningMethodToApi(formData.learningMethod) || null,
    whatsAppGroupLink: formData.whatsAppGroupLink || null,
    schedule: schedule.length > 0 ? schedule : null,
  }
}

/**
 * Gets the class name for display (with fallback)
 */
export function getClassDisplayName(classData: ClassDetailResponseDto): string {
  return classData.className || 'Unknown Class'
}

/**
 * Checks if the form data has been modified from the original API data
 */
export function hasFormDataChanged(
  originalData: ClassDetailResponseDto,
  currentFormData: ClassCreationData,
): boolean {
  const transformedOriginal = transformApiToFormData(originalData)
  
  // Compare key fields that can be edited
  const fieldsToCompare: (keyof ClassCreationData)[] = [
    'className',
    'semesterId',
    'teacherId',
    'academicSupervisorId',
    'administrativeSupervisorId',
    'maxStudents',
    'allowedGender',
    'learningMethod',
    'ageRestrictionFrom',
    'ageRestrictionTo',
    'whatsAppGroupLink',
  ]

  // Check basic fields
  for (const field of fieldsToCompare) {
    if (transformedOriginal[field] !== currentFormData[field]) {
      return true
    }
  }

  // Check schedule changes
  const originalSchedule = transformedOriginal.schedule
  const currentSchedule = currentFormData.schedule

  if (originalSchedule.length !== currentSchedule.length) {
    return true
  }

  for (let i = 0; i < originalSchedule.length; i++) {
    const orig = originalSchedule[i]
    const curr = currentSchedule[i]
    
    if (
      orig.enabled !== curr.enabled ||
      orig.timeSlot?.startTime !== curr.timeSlot?.startTime ||
      orig.timeSlot?.endTime !== curr.timeSlot?.endTime
    ) {
      return true
    }
  }

  return false
}