import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { GenericModal } from '@/components/shared/GenericModal'
import { AlertModal } from '@/components/shared/AlertModal'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useClassStudents, useClassCourses, useCourseLevels } from '../../api'
import { useNoStudentsAlertModal } from '@/hooks/useGenericModal'

interface AddStudentModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (data: {
    studentId: number
    courseId: number
    levelId: number
  }) => void
  classId: string
  className: string
  isLoading?: boolean
}

export function AddStudentModal({
  isOpen,
  onClose,
  onSave,
  classId,
  className,
  isLoading = false,
}: AddStudentModalProps) {
  const { t, i18n } = useTranslation()
  const isRtl = i18n.language === 'ar'
  const [selectedStudent, setSelectedStudent] = useState('')
  const [selectedCourse, setSelectedCourse] = useState('')
  const [selectedLevel, setSelectedLevel] = useState('')

  const noStudentsAlertModal = useNoStudentsAlertModal()

  // API hooks for fetching data
  const { data: students, isLoading: isLoadingStudents } = useClassStudents(
    classId,
    {
      enabled: isOpen && !!classId,
      Limit: 100, // Fetch up to 100 students
    },
  )

  const { data: courses, isLoading: isLoadingCourses } = useClassCourses({
    enabled: isOpen,
    limit: 50,
  })

  const { data: levels, isLoading: isLoadingLevels } = useCourseLevels({
    courseId: selectedCourse ? parseInt(selectedCourse) : undefined,
    enabled: isOpen && !!selectedCourse,
    limit: 20,
  })

  const handleSave = () => {
    if (!selectedStudent || !selectedCourse || !selectedLevel) return

    onSave({
      studentId: parseInt(selectedStudent),
      courseId: parseInt(selectedCourse),
      levelId: parseInt(selectedLevel),
    })
  }

  const handleCancel = () => {
    // Reset form
    setSelectedStudent('')
    setSelectedCourse('')
    setSelectedLevel('')
    onClose()
  }

  const handleCourseChange = (courseId: string) => {
    setSelectedCourse(courseId)
    setSelectedLevel('') // Clear level when course changes
  }

  useEffect(() => {
    if (
      isOpen &&
      !isLoadingStudents &&
      students !== undefined &&
      students.data &&
      students.data.length === 0
    ) {
      onClose()
      noStudentsAlertModal.open()
    }
  }, [isOpen, isLoadingStudents, students, noStudentsAlertModal, onClose])

  return (
    <>
      <GenericModal
        isOpen={isOpen}
        onClose={handleCancel}
        title={t('classes.addStudent.title')}
        subtitle={t('classes.addStudent.description', { className })}
        primaryAction={{
          label: isLoading ? t('common.loading') : t('classes.addStudent.add'),
          onClick: handleSave,
          disabled:
            !selectedStudent || !selectedCourse || !selectedLevel || isLoading,
        }}
        secondaryAction={{
          label: t('common.cancel'),
          onClick: handleCancel,
        }}
      >
        {/* Modal Content */}
        <div className="flex flex-col gap-5">
          {/* Student Selection */}
          <div className="flex flex-col gap-1">
            <label className="text-[14px] font-medium text-neutral-900 leading-[20px] tracking-[-0.084px]">
              {t('classes.addStudent.student')}
            </label>
            <Select
              value={selectedStudent}
              onValueChange={setSelectedStudent}
              dir={isRtl ? 'rtl' : 'ltr'}
              disabled={isLoadingStudents}
            >
              <SelectTrigger className="w-full text-right">
                <SelectValue
                  placeholder={
                    isLoadingStudents
                      ? t('classes.addStudent.loading')
                      : t('classes.addStudent.selectStudent')
                  }
                />
              </SelectTrigger>
              <SelectContent>
                {students?.data?.map((student) => (
                  <SelectItem
                    key={student.studentInfo?.id}
                    value={student.studentInfo?.id || ''}
                  >
                    {student.studentInfo?.nameAr || student.studentInfo?.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Course Selection */}
          <div className="flex flex-col gap-1 ">
            <label className="text-[14px] font-medium text-neutral-900 leading-[20px] tracking-[-0.084px]">
              {t('classes.addStudent.course')}
            </label>
            <Select
              value={selectedCourse}
              onValueChange={handleCourseChange}
              dir={isRtl ? 'rtl' : 'ltr'}
              disabled={isLoadingCourses}
            >
              <SelectTrigger className="w-full text-right">
                <SelectValue
                  placeholder={
                    isLoadingCourses
                      ? t('classes.addStudent.loading')
                      : t('classes.addStudent.selectCourse')
                  }
                />
              </SelectTrigger>
              <SelectContent>
                {courses?.map((course) => (
                  <SelectItem key={course.value} value={course.value}>
                    {course.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {!isLoadingCourses &&
              courses !== undefined &&
              courses.length === 0 && (
                <p className="text-sm text-gray-500 text-right mt-1">
                  {t('classes.addStudent.noCoursesAvailable')}
                </p>
              )}
          </div>

          {/* Level Selection */}
          <div className="flex flex-col gap-1">
            <label className="text-[14px] font-medium text-neutral-900 leading-[20px] tracking-[-0.084px]">
              {t('classes.addStudent.level')}
            </label>
            <Select
              value={selectedLevel}
              onValueChange={setSelectedLevel}
              dir={isRtl ? 'rtl' : 'ltr'}
              disabled={!selectedCourse || isLoadingLevels}
            >
              <SelectTrigger className="w-full text-right">
                <SelectValue
                  placeholder={
                    !selectedCourse
                      ? t('classes.addStudent.selectCourseFirst')
                      : isLoadingLevels
                        ? t('classes.addStudent.loading')
                        : t('classes.addStudent.selectLevel')
                  }
                />
              </SelectTrigger>
              <SelectContent>
                {levels?.map((level) => (
                  <SelectItem key={level.value} value={level.value}>
                    {level.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {!selectedCourse && (
              <p className="text-sm text-gray-500 text-right mt-1">
                {t('classes.addStudent.pleaseSelectCourseFirst')}
              </p>
            )}
            {selectedCourse &&
              !isLoadingLevels &&
              levels !== undefined &&
              levels.length === 0 && (
                <p className="text-sm text-gray-500 text-right mt-1">
                  {t('classes.addStudent.noLevelsAvailable')}
                </p>
              )}
          </div>
        </div>
      </GenericModal>

      {/* Alert Modal for No Students */}
      <AlertModal
        open={noStudentsAlertModal.isOpen}
        onClose={() => {
          noStudentsAlertModal.close()
          // Reset form state when alert is closed
          setSelectedStudent('')
          setSelectedCourse('')
          setSelectedLevel('')
        }}
        title={t('classes.addStudent.noStudentsAlert.title')}
        description={t('classes.addStudent.noStudentsAlert.description')}
      />
    </>
  )
}
