import React, { useCallback, useRef, useState } from 'react'
import ReactCrop, {
  centerCrop,
  makeAspectCrop
} from 'react-image-crop'
import type {Crop, PixelCrop} from 'react-image-crop';
import { useTranslation } from 'react-i18next'

import 'react-image-crop/dist/ReactCrop.css'

import { Modal } from '@/components/shared/Modal'

interface ImageCropModalProps {
  isOpen: boolean
  onClose: () => void
  imageSrc: string
  onCropComplete: (croppedImageUrl: string) => void
  aspect?: number // Allow customizable aspect ratio
}

function centerAspectCrop(
  mediaWidth: number,
  mediaHeight: number,
  aspect: number,
) {
  return centerCrop(
    makeAspectCrop(
      {
        unit: '%',
        width: 90,
      },
      aspect,
      mediaWidth,
      mediaHeight,
    ),
    mediaWidth,
    mediaHeight,
  )
}

export const ImageCropModal: React.FC<ImageCropModalProps> = ({
  isOpen,
  onClose,
  imageSrc,
  onCropComplete,
  aspect = 16 / 9, // Default aspect ratio
}) => {
  const { t } = useTranslation()
  const [crop, setCrop] = useState<Crop>()
  const [completedCrop, setCompletedCrop] = useState<PixelCrop>()
  const [scale, setScale] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const imgRef = useRef<HTMLImageElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const onImageLoad = useCallback(
    (e: React.SyntheticEvent<HTMLImageElement>) => {
      const { width, height } = e.currentTarget
      setCrop(centerAspectCrop(width, height, aspect))
    },
    [aspect],
  )

  const getCroppedImg = useCallback(async () => {
    if (!completedCrop || !imgRef.current || !canvasRef.current) {
      return null
    }

    const image = imgRef.current
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')

    if (!ctx) {
      return null
    }

    const scaleX = image.naturalWidth / image.width
    const scaleY = image.naturalHeight / image.height

    canvas.width = completedCrop.width
    canvas.height = completedCrop.height

    ctx.clearRect(0, 0, canvas.width, canvas.height)

    ctx.drawImage(
      image,
      completedCrop.x * scaleX,
      completedCrop.y * scaleY,
      completedCrop.width * scaleX,
      completedCrop.height * scaleY,
      0,
      0,
      completedCrop.width,
      completedCrop.height,
    )

    return new Promise<string>((resolve, reject) => {
      canvas.toBlob(
        (blob) => {
          if (blob) {
            const url = URL.createObjectURL(blob)
            resolve(url)
          } else {
            reject(new Error('Failed to create blob'))
          }
        },
        'image/jpeg',
        0.9,
      )
    })
  }, [completedCrop])

  const handleSave = async () => {
    try {
      setIsLoading(true)
      const croppedImageUrl = await getCroppedImg()

      if (croppedImageUrl) {
        onCropComplete(croppedImageUrl)
        onClose()
      } else {
        alert(t('courses.imageCrop.error', 'Failed to crop image. Please try again.'))
      }
    } catch (error) {
      console.error('Error cropping image:', error)
      alert(t('courses.imageCrop.error', 'Error cropping image. Please try again.'))
    } finally {
      setIsLoading(false)
    }
  }

  const handleClose = () => {
    if (!isLoading) {
      onClose()
    }
  }

  React.useEffect(() => {
    if (isOpen) {
      setScale(1)
      setCrop(undefined)
      setCompletedCrop(undefined)
      setIsLoading(false)
    }
  }, [isOpen])

  return (
    <>
      <Modal
        title={t('courses.imageCrop.title', 'ضبط الصورة')}
        actionButtonTitle={t('courses.imageCrop.save', 'حفظ الصورة')}
        cancelButtonTitle={t('common.cancel', 'إلغاء')}
        isOpen={isOpen}
        onClose={handleClose}
        onAction={handleSave}
        isLoading={isLoading}
      >
        <div className="relative rounded-lg overflow-hidden flex-1 min-h-0 flex items-center justify-center">
          <div className="w-full h-full flex items-center justify-center">
            <ReactCrop
              crop={crop}
              onChange={(_, percentCrop) => setCrop(percentCrop)}
              onComplete={(c) => {
                setCompletedCrop(c)
              }}
              aspect={aspect}
              minWidth={100}
              minHeight={Math.round(100 / aspect)}
              className="max-w-full max-h-full"
            >
              <img
                ref={imgRef}
                alt={t('courses.imageCrop.altText', 'صورة للقطع')}
                src={imageSrc}
                style={{
                  transform: `scale(${scale})`,
                  maxWidth: '100%',
                  maxHeight: '60vh',
                  objectFit: 'contain',
                }}
                onLoad={onImageLoad}
              />
            </ReactCrop>
          </div>
        </div>

        <div className="flex items-center gap-4 px-4 py-2 bg-gray-50 rounded-lg">
          <span className="text-sm font-medium text-[#2f2b3de6] whitespace-nowrap min-w-[3rem] text-center">
            {Math.round(scale * 100)}%
          </span>
          <input
            type="range"
            min="0.5"
            max="3"
            step="0.1"
            value={scale}
            onChange={(e) => setScale(Number(e.target.value))}
            className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
            disabled={isLoading}
          />
        </div>
      </Modal>

      {/* Hidden canvas for cropping - ESSENTIAL for getCroppedImg to work */}
      <canvas
        ref={canvasRef}
        style={{
          display: 'none',
          position: 'absolute',
          top: '-9999px',
          left: '-9999px',
        }}
      />
    </>
  )
}