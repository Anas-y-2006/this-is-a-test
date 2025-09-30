import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { GenericModal } from '@/components/shared/GenericModal'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useClasses, useClassStudents, useClass } from '../../api'

interface MoveStudentToAnotherClassProps {
  isOpen: boolean
  onClose: () => void
  onSave: (data: { studentId: string; enrollmentId: string; targetClassId: number }) => void
  currentClassId: string
  studentId?: string
  enrollmentId?: string
  isLoading?: boolean
}

export function MoveStudentToAnotherClass({
  isOpen,
  onClose,
  onSave,
  currentClassId,
  studentId,
  enrollmentId,
  isLoading = false,
}: MoveStudentToAnotherClassProps) {
  const { t, i18n } = useTranslation()
  const isRtl = i18n.language === 'ar'
  const [selectedStudent, setSelectedStudent] = useState(studentId || '')
  const [selectedEnrollment, setSelectedEnrollment] = useState(enrollmentId || '')
  const [selectedTargetClass, setSelectedTargetClass] = useState('')

  // Fetch available classes, excluding the current class
  const { data: classesData, isLoading: isLoadingClasses } = useClasses({
    enabled: isOpen,
    limit: 100,
  })

  // Fetch students from current class if no specific student is provided
  const { data: studentsData, isLoading: isLoadingStudents } = useClassStudents(
    currentClassId,
    {
      enabled: isOpen && !studentId,
      Limit: 100,
    },
  )

  // Fetch selected target class details for schedule
  const { data: targetClassData } = useClass(selectedTargetClass, {
    enabled: isOpen && !!selectedTargetClass,
  })

  // Filter out the current class from available options
  const availableClasses =
    classesData?.data?.filter(
      (classItem) => classItem.id && classItem.id !== currentClassId,
    ) || []

  // Get current student data if studentId is provided
  const currentStudent = studentId
    ? studentsData?.data?.find(s => s.studentInfo?.id === studentId)
    : studentsData?.data?.find(s => s.id === selectedEnrollment)

  const handleSave = () => {
    if (!selectedTargetClass || !selectedStudent || !selectedEnrollment) return

    onSave({
      studentId: selectedStudent,
      enrollmentId: selectedEnrollment,
      targetClassId: parseInt(selectedTargetClass),
    })
  }

  const handleStudentChange = (enrollmentIdValue: string) => {
    setSelectedEnrollment(enrollmentIdValue)
    const student = studentsData?.data?.find(s => s.id === enrollmentIdValue)
    if (student?.studentInfo?.id) {
      setSelectedStudent(student.studentInfo.id)
    }
  }

  const handleCancel = () => {
    setSelectedTargetClass('')
    setSelectedStudent(studentId || '')
    setSelectedEnrollment(enrollmentId || '')
    onClose()
  }

  // Format schedule display
  const formatSchedule = (schedule: Array<string> | null) => {
    if (!schedule || schedule.length === 0) return []

    return schedule.map((item, index) => {
      if (typeof item === 'string') {
        return { key: index, display: item }
      }
      return { key: index, display: item }
    })
  }

  const studentDisplayName = currentStudent?.studentInfo
    ? (isRtl
        ? currentStudent.studentInfo.nameAr || currentStudent.studentInfo.name
        : currentStudent.studentInfo.name || currentStudent.studentInfo.nameAr)
    : ''

  return (
    <GenericModal
      isOpen={isOpen}
      onClose={handleCancel}
      title={t('classes.moveStudent.title')}
      subtitle={t('classes.moveStudent.description', {
        studentName: studentId ? studentDisplayName : ''
      })}
      primaryAction={{
        label: isLoading ? t('common.moving') : t('classes.moveStudent.move'),
        onClick: handleSave,
        disabled: !selectedTargetClass || !selectedStudent || !selectedEnrollment || isLoading,
      }}
      secondaryAction={{
        label: t('common.cancel'),
        onClick: handleCancel,
      }}
    >
      <div className="flex flex-col gap-5">
        {/* Student Selection - only show if no specific student provided */}
        {!studentId && (
          <div className="flex flex-col gap-1">
            <label className="text-[14px] font-medium text-neutral-900 leading-[20px] tracking-[-0.084px]">
              {t('classes.moveStudent.student')}
            </label>
            <Select
              value={selectedEnrollment}
              onValueChange={handleStudentChange}
              dir={isRtl ? 'rtl' : 'ltr'}
              disabled={isLoadingStudents}
            >
              <SelectTrigger className="w-full text-right">
                <SelectValue
                  placeholder={
                    isLoadingStudents
                      ? t('common.loading')
                      : t('classes.moveStudent.selectStudent')
                  }
                />
              </SelectTrigger>
              <SelectContent>
                {studentsData?.data?.map((student) => (
                  <SelectItem
                    key={student.id}
                    value={student.id || ''}
                  >
                    {isRtl
                      ? student.studentInfo?.nameAr || student.studentInfo?.name
                      : student.studentInfo?.name || student.studentInfo?.nameAr}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        {/* Target Class Selection */}
        <div className="flex flex-col gap-1">
          <label className="text-[14px] font-medium text-neutral-900 leading-[20px] tracking-[-0.084px]">
            {t('classes.moveStudent.targetClass')}
          </label>
          <Select
            value={selectedTargetClass}
            onValueChange={setSelectedTargetClass}
            dir={isRtl ? 'rtl' : 'ltr'}
            disabled={isLoadingClasses}
          >
            <SelectTrigger className="w-full text-right">
              <SelectValue
                placeholder={
                  isLoadingClasses
                    ? t('classes.moveStudent.loadingClasses')
                    : t('classes.moveStudent.selectTargetClass')
                }
              />
            </SelectTrigger>
            <SelectContent>
              {availableClasses.map((classItem) => (
                <SelectItem key={classItem.id} value={classItem.id!}>
                  {classItem.className}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Show message if no classes available */}
          {!isLoadingClasses && availableClasses.length === 0 && (
            <p className="text-sm text-gray-500 text-right mt-1">
              {t('classes.moveStudent.noClassesAvailable')}
            </p>
          )}
        </div>

        {/* Schedule Display */}
        {selectedTargetClass && targetClassData?.schedule && (
          <div className="flex gap-3 items-start flex-wrap">
            {formatSchedule(targetClassData.schedule).map((scheduleItem) => (
              <div
                key={scheduleItem.key}
                className="bg-white border border-[#ebebeb] rounded-[6px] px-2 py-1"
              >
                <span className="text-[14px] font-medium text-[#5c5c5c] tracking-[-0.084px]">
                  {scheduleItem.display}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Blockquote Warning */}
        {selectedTargetClass && (
          <div className="bg-neutral-100 border-l-4 border-[#7b7b7b] rounded-tl-[10px] rounded-bl-[10px] px-6 py-2.5">
            <p className="text-[14px] text-neutral-900 text-right tracking-[-0.084px] leading-[20px]">
              {t('classes.moveStudent.warning')}
            </p>
          </div>
        )}
      </div>
    </GenericModal>
  )
}
