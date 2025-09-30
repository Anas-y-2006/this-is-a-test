import React, { useCallback, useRef, useState } from 'react'
import { RiCloseLine, RiEdit2Line, RiUploadCloud2Line } from 'react-icons/ri'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'
import { ImageCropModal } from './modals/ImageCropModal'

interface CourseImageUploadProps {
  uploadedImageFile?: File | null
  uploadedImagePreview?: string
  backgroundImageURL?: string
  onImageChange: (imageData: {
    file?: File | null
    preview?: string
    url?: string
  }) => void
}

export const CourseImageUpload: React.FC<CourseImageUploadProps> = ({
  uploadedImageFile,
  uploadedImagePreview,
  backgroundImageURL,
  onImageChange,
}) => {
  const { t, i18n } = useTranslation()
  const isRtl = i18n.language === 'ar'
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [isDragOver, setIsDragOver] = useState(false)
  const [showCropModal, setShowCropModal] = useState(false)
  const [selectedImageForCrop, setSelectedImageForCrop] = useState<string | null>(null)

  const hasImage = uploadedImagePreview || backgroundImageURL
  const displayImage = uploadedImagePreview || backgroundImageURL

  const handleFileSelect = useCallback(
    (file: File) => {
      if (file && file.type.startsWith('image/')) {
        const reader = new FileReader()
        reader.onload = (e) => {
          const result = e.target?.result as string
          setSelectedImageForCrop(result)
          setShowCropModal(true)
        }
        reader.readAsDataURL(file)
      }
    },
    [],
  )

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault()
      setIsDragOver(false)

      const files = e.dataTransfer.files
      if (files.length > 0) {
        handleFileSelect(files[0])
      }
    },
    [handleFileSelect],
  )

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragOver(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragOver(false)
  }, [])

  const handleFileInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files
      if (files && files.length > 0) {
        handleFileSelect(files[0])
      }
    },
    [handleFileSelect],
  )

  const handleCropComplete = useCallback(
    (croppedImageFile: File, croppedImagePreview: string) => {
      onImageChange({
        file: croppedImageFile,
        preview: croppedImagePreview,
        url: undefined,
      })
      setShowCropModal(false)
      setSelectedImageForCrop(null)
    },
    [onImageChange],
  )

  const handleCropCancel = useCallback(() => {
    setShowCropModal(false)
    setSelectedImageForCrop(null)
  }, [])

  const handleRemoveImage = useCallback(() => {
    onImageChange({
      file: null,
      preview: undefined,
      url: undefined,
    })
  }, [onImageChange])

  const handleEditImage = useCallback(() => {
    if (displayImage) {
      setSelectedImageForCrop(displayImage)
      setShowCropModal(true)
    }
  }, [displayImage])

  const handleClickUpload = useCallback(() => {
    fileInputRef.current?.click()
  }, [])

  return (
    <div className="space-y-2">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileInputChange}
        className="hidden"
      />

      {hasImage ? (
        <div className="relative group">
          <div className="w-full h-48 rounded-lg overflow-hidden border border-gray-200">
            <img
              src={displayImage}
              alt={t('courses.creation.form.imageUpload.preview', 'معاينة صورة الدورة')}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-200 rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100">
            <div className="flex gap-2">
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={handleEditImage}
                className="bg-white/90 hover:bg-white text-gray-700 border-0"
              >
                <RiEdit2Line className="w-4 h-4" />
              </Button>
              <Button
                type="button"
                variant="destructive"
                size="sm"
                onClick={handleRemoveImage}
                className="bg-red-500/90 hover:bg-red-600 text-white border-0"
              >
                <RiCloseLine className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <div
          className={`w-full h-48 border-2 border-dashed rounded-lg flex flex-col items-center justify-center cursor-pointer transition-all duration-200 ${
            isDragOver
              ? 'border-blue-400 bg-blue-50'
              : 'border-gray-300 hover:border-gray-400 hover:bg-gray-50'
          }`}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onClick={handleClickUpload}
        >
          <div className="text-center space-y-3">
            <div className="w-12 h-12 mx-auto bg-gray-100 rounded-full flex items-center justify-center">
              <RiUploadCloud2Line className="w-6 h-6 text-gray-400" />
            </div>

            <div className="space-y-1">
              <p className="text-sm font-medium text-gray-700">
                {t('courses.creation.form.imageUpload.dragAndDrop', 'اسحب وأفلت صورة هنا')}
              </p>
              <p className="text-xs text-gray-500">
                {t('courses.creation.form.imageUpload.orClickToSelect', 'أو انقر للاختيار')}
              </p>
            </div>

            <Button
              type="button"
              variant="outline"
              size="sm"
              className="mt-2"
              onClick={(e) => {
                e.stopPropagation()
                handleClickUpload()
              }}
            >
              {t('courses.creation.form.imageUpload.selectFile', 'اختر ملف')}
            </Button>
          </div>
        </div>
      )}

      <p className="text-xs text-gray-500" dir={isRtl ? 'rtl' : 'ltr'}>
        {t(
          'courses.creation.form.imageUpload.supportedFormats',
          'الصيغ المدعومة: JPG, PNG, GIF (الحد الأقصى: 5MB)',
        )}
      </p>

      {showCropModal && selectedImageForCrop && (
        <ImageCropModal
          isOpen={showCropModal}
          imageSrc={selectedImageForCrop}
          onCropComplete={handleCropComplete}
          onCancel={handleCropCancel}
          aspectRatio={16 / 9}
          title={t('courses.creation.form.imageUpload.cropTitle', 'اقتصاص صورة الدورة')}
        />
      )}
    </div>
  )
}