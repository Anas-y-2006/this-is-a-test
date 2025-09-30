import { useEffect, useMemo, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { classCreationStep1Schema } from '../../schemas'
import type { StepComponentProps } from '@/components/shared/stepper/types/type'
import type { ClassCreationData } from '../../types'
import {
  FormInput,
  FormSelect,
  FormMultiSelect,
  FormSwitch,
  FormTextarea,
} from '@/components/shared/form'
import { useClassSemesters } from '../../api/useClassSemesters'
import { useClassCourses } from '../../api/useClassCourses'
import { useClassTeachers } from '../../api/useClassTeachers'
import { useCourseLevels } from '../../api/useCourseLevels'
import { useMultipleCourseLevels } from '../../api/useMultipleCourseLevels'

export function ClassInformationStep({
  data,
  onDataChange,
  onValidationChange,
}: StepComponentProps<ClassCreationData>) {
  const { t } = useTranslation()
  const lastValidationResult = useRef<boolean | undefined>(undefined)

  // API hooks
  const { data: semesters = [], isLoading: isLoadingSemesters } = useClassSemesters()
  const { data: courses = [], isLoading: isLoadingCourses } = useClassCourses()
  const { data: teachers = [], isLoading: isLoadingTeachers } = useClassTeachers()
  
  // Get levels for selected courses
  const selectedCourseIds = data.courseIds || []
  const selectedCourseIdsAsNumbers = selectedCourseIds.map(id => parseInt(id)).filter(id => !isNaN(id))
  
  // Use different hooks based on number of selected courses
  const isSingleCourse = selectedCourseIdsAsNumbers.length === 1
  const isMultipleCourses = selectedCourseIdsAsNumbers.length > 1
  
  // Single course levels
  const { data: singleCourseLevels = [], isLoading: isLoadingSingleLevels } = useCourseLevels({
    courseId: isSingleCourse ? selectedCourseIdsAsNumbers[0] : undefined,
    enabled: isSingleCourse && data.hasLevels
  })
  
  // Multiple courses levels
  const { data: multipleCourseLevels = [], isLoading: isLoadingMultipleLevels } = useMultipleCourseLevels(
    isMultipleCourses ? selectedCourseIdsAsNumbers : [],
    { enabled: isMultipleCourses && data.hasLevels }
  )
  
  // Combine results
  const levelOptions = isSingleCourse ? singleCourseLevels : multipleCourseLevels
  const isLoadingLevels = isLoadingSingleLevels || isLoadingMultipleLevels

  const step1Data = useMemo(
    () => ({
      className: data.className,
      semesterId: data.semesterId,
      courseIds: data.courseIds,
      hasLevels: data.hasLevels,
      levelIds: data.levelIds,
      teacherId: data.teacherId,
      academicSupervisorId: data.academicSupervisorId,
      administrativeSupervisorId: data.administrativeSupervisorId,
      notes: data.notes,
    }),
    [data],
  )

  // Validate step data with debouncing to prevent infinite loops
  useEffect(() => {
    const result = classCreationStep1Schema.safeParse(step1Data)

    // Only call onValidationChange if validation result changed
    if (lastValidationResult.current !== result.success) {
      lastValidationResult.current = result.success
      onValidationChange(result.success)
    }
  }, [step1Data]) // Removed onValidationChange from deps to prevent loops

  const handleInputChange = (field: keyof ClassCreationData, value: any) => {
    if (field === 'hasLevels' && !value) {
      // Clear levelIds when hasLevels is turned off
      onDataChange({ [field]: value, levelIds: [] })
    } else {
      onDataChange({ [field]: value })
    }
  }

  return (
    <div className="flex flex-col gap-6 w-full">
      <div className="flex flex-col gap-4 w-full">
        <div className="grid grid-cols-2 gap-4 w-full">
          <div className="w-full">
            <FormInput
              label={t('classes.fields.className.label')}
              value={data.className}
              onChange={(e) => handleInputChange('className', e.target.value)}
              placeholder={t('classes.fields.className.placeholder')}
              required
            />
          </div>

          <div className="w-full">
            <FormSelect
              label={t('classes.fields.semester.label')}
              value={data.semesterId}
              onValueChange={(value) => handleInputChange('semesterId', value)}
              options={semesters}
              placeholder={isLoadingSemesters ? t('common.loading') : t('classes.fields.semester.placeholder')}
              disabled={isLoadingSemesters}
            />
          </div>
        </div>

        <div className="flex gap-4 h-[60px] w-full justify-center items-center">
          <div className="flex-1 min-w-0">
            <FormMultiSelect
              label={t('classes.fields.course.label')}
              values={data.courseIds || []}
              onValuesChange={(values) =>
                handleInputChange('courseIds', values)
              }
              options={courses}
              placeholder={isLoadingCourses ? t('common.loading') : t('classes.fields.course.placeholder')}
              required
              disabled={isLoadingCourses}
            />
          </div>

          <div className="flex-1 h-full ">
            <div className="flex gap-6 h-full items-center">
              <FormSwitch
                label={t('classes.fields.hasLevels.label')}
                checked={data.hasLevels}
                onCheckedChange={(checked: any) =>
                  handleInputChange('hasLevels', checked)
                }
                className="mr-2"
              />
              {data.hasLevels && (
                <div className="w-full transition-all duration-300 ease-in-out">
                  <FormMultiSelect
                    values={data.levelIds || []}
                    onValuesChange={(values) =>
                      handleInputChange('levelIds', values)
                    }
                    options={levelOptions}
                    placeholder={isLoadingLevels ? t('common.loading') : t('classes.fields.levels.placeholder')}
                    required={data.hasLevels}
                    disabled={isLoadingLevels || selectedCourseIdsAsNumbers.length === 0}
                  />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Conditional Level Selection */}
      </div>

      {/* Separator */}
      <div className="bg-[#ebebeb] h-px w-full" />

      {/* Supervisors and Staff Information */}
      <div className="flex flex-col gap-4 w-full">
        <h3 className="text-[16px] font-medium text-[#5c5c5c] leading-[24px] tracking-[-0.176px] ">
          {t('classes.sections.supervisorsInfo.title')}
        </h3>

        <div className="flex gap-4 w-full">
          <div className="flex-1">
            <FormSelect
              label={t('classes.fields.academicSupervisor.label')}
              value={data.academicSupervisorId}
              onValueChange={(value) =>
                handleInputChange('academicSupervisorId', value)
              }
              options={teachers}
              placeholder={isLoadingTeachers ? t('common.loading') : t('classes.fields.academicSupervisor.placeholder')}
              required
              disabled={isLoadingTeachers}
            />
          </div>

          <div className="flex-1">
            <FormSelect
              label={t('classes.fields.administrativeSupervisor.label')}
              value={data.administrativeSupervisorId}
              onValueChange={(value) =>
                handleInputChange('administrativeSupervisorId', value)
              }
              options={teachers}
              placeholder={isLoadingTeachers ? t('common.loading') : t('classes.fields.administrativeSupervisor.placeholder')}
              required
              disabled={isLoadingTeachers}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 w-full">
          <div>
            <FormSelect
              label={t('classes.fields.teacher.label')}
              value={data.teacherId}
              onValueChange={(value) => handleInputChange('teacherId', value)}
              options={teachers}
              placeholder={isLoadingTeachers ? t('common.loading') : t('classes.fields.teacher.placeholder')}
              required
              disabled={isLoadingTeachers}
            />
            <div /> {/* Empty space for alignment */}
          </div>
        </div>
      </div>

      {/* Separator */}
      <div className="bg-[#ebebeb] h-px w-full" />

      {/* Notes */}
      <div className="w-full">
        <FormTextarea
          label={t('classes.fields.notes.label')}
          value={data.notes}
          onChange={(e) => handleInputChange('notes', e.target.value)}
          placeholder={t('classes.fields.notes.placeholder')}
          rows={4}
          className="w-full"
        />
      </div>
    </div>
  )
}
