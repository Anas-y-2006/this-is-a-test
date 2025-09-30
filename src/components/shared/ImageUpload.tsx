import React, { useCallback, useRef, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import { CloudUploadIcon, EditIcon, TrashIcon } from 'lucide-react'
import { Button } from '../ui/button'
import { Separator } from '../ui/separator'
import { ImageCropModal } from './ImageCropModal'

interface ImageUploadSectionProps {
  label: string
  uploadedImage?: string | null
  onImageChange?: (imageUrl: string | null) => void
  acceptedFormats?: Array<string>
  maxSize?: number
  className?: string
}

export const ImageUploadSection: React.FC<ImageUploadSectionProps> = ({
  label,
  uploadedImage,
  onImageChange,
  acceptedFormats = ['.png', '.jpg', '.jpeg', '.gif'],
  maxSize = 5 * 1024 * 1024,
  className = '',
}) => {
  const [isCropModalOpen, setIsCropModalOpen] = useState(false)

  // Store original image internally - this persists the original for cropping
  const originalImageRef = useRef<string | null>(null)

  const onDrop = useCallback(
    (acceptedFiles: Array<File>) => {
      const file = acceptedFiles[0]
      if (file) {
        const reader = new FileReader()
        reader.onload = () => {
          const imageUrl = reader.result as string
          // Store as original for future cropping operations
          originalImageRef.current = imageUrl
          onImageChange?.(imageUrl)
        }
        reader.readAsDataURL(file)
      }
    },
    [onImageChange],
  )

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': acceptedFormats,
    },
    maxSize,
    multiple: false,
  })

  const handleDeleteImage = () => {
    originalImageRef.current = null
    onImageChange?.(null)
  }

  const handleEditImage = () => {
    if (originalImageRef.current) {
      setIsCropModalOpen(true)
    }
  }

  const handleCropComplete = (croppedImageUrl: string) => {
    // Only update the displayed image, keep the original for future crops
    onImageChange?.(croppedImageUrl)
  }

  const handleCropModalClose = () => {
    setIsCropModalOpen(false)
  }

  // Sync original image ref when uploadedImage changes from external source
  React.useEffect(() => {
    if (uploadedImage && !originalImageRef.current) {
      originalImageRef.current = uploadedImage
    } else if (!uploadedImage) {
      originalImageRef.current = null
    }
  }, [uploadedImage])

  const formatFileSize = (bytes: number) => {
    return `${Math.round(bytes / (1024 * 1024))}MB`
  }

  return (
    <>
      <div
        className={`flex flex-col  gap-4 relative self-stretch w-full ${className}`}
      >
        <Separator className="relative self-stretch w-full h-px mt-[-1.00px]" />

        <label className="self-stretch text-gray-600 text-[15px] leading-[22px] relative tracking-[0] ">
          {label}
        </label>

        {!uploadedImage ? (
          <div
            {...getRootProps()}
            className={`flex flex-col h-[121px] items-center justify-center gap-2.5 p-2.5 relative self-stretch w-full bg-white rounded-lg border border-dashed cursor-pointer transition-colors ${
              isDragActive
                ? 'border-teal-700 bg-teal-50'
                : 'border-gray-300 hover:border-teal-700 hover:bg-teal-25'
            }`}
          >
            <input {...getInputProps()} />
            <CloudUploadIcon className="relative w-6 h-6 text-gray-500" />

            <div className="inline-flex flex-col items-center gap-1 relative">
              <div className="w-fit mt-[-1.00px] font-normal text-[15px] text-center leading-[15px] relative tracking-[0] ">
                <span className="text-gray-500 leading-[22px]">
                  {isDragActive ? 'اسقط الملف هنا' : 'اسحب الملف من هنا او '}
                </span>
                {!isDragActive && (
                  <span className="font-semibold text-teal-700 leading-[22px]">
                    حمل الملف
                  </span>
                )}
              </div>
            </div>

            <div className="relative self-stretch text-gray-500 text-[12px] text-center tracking-[0.8px] leading-[14px]">
              {acceptedFormats.join(', ').toUpperCase()} UPTO{' '}
              {formatFileSize(maxSize)}
            </div>
          </div>
        ) : (
          <div className="relative self-stretch w-full">
            <div className="relative w-[300px] mx-auto h-[200px]  overflow-hidden">
              <img
                src={uploadedImage}
                alt={label}
                className="w-full h-full object-cover"
              />

              <div className="absolute bottom-3 right-3 flex gap-2">
                <Button
                  onClick={handleDeleteImage}
                  size="sm"
                  className="w-10 h-10 p-0 bg-red-500 hover:bg-red-600 text-white rounded-lg shadow-md"
                >
                  <TrashIcon className="w-4 h-4" />
                </Button>

                <Button
                  onClick={handleEditImage}
                  size="sm"
                  className="w-10 h-10 p-0 bg-gray-700 hover:bg-gray-800 text-white rounded-lg shadow-md"
                  disabled={!originalImageRef.current}
                >
                  <EditIcon className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>

      {originalImageRef.current && (
        <ImageCropModal
          isOpen={isCropModalOpen}
          onClose={handleCropModalClose}
          imageSrc={originalImageRef.current}
          onCropComplete={handleCropComplete}
        />
      )}
    </>
  )
}
