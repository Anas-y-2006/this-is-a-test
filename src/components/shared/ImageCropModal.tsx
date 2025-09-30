import React, { useCallback, useRef, useState } from 'react'
import ReactCrop, {
  
  
  centerCrop,
  makeAspectCrop
} from 'react-image-crop'
import type {Crop, PixelCrop} from 'react-image-crop';

import 'react-image-crop/dist/ReactCrop.css'

import { Modal } from './Modal'

interface ImageCropModalProps {
  isOpen: boolean
  onClose: () => void
  imageSrc: string
  onCropComplete: (croppedImageUrl: string) => void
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
}) => {
  const [crop, setCrop] = useState<Crop>()
  const [completedCrop, setCompletedCrop] = useState<PixelCrop>()
  const [scale, setScale] = useState(1)
  const imgRef = useRef<HTMLImageElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const isLoadingRef = useRef(false)

  const onImageLoad = useCallback(
    (e: React.SyntheticEvent<HTMLImageElement>) => {
      const { width, height } = e.currentTarget
      setCrop(centerAspectCrop(width, height, 16 / 9))
    },
    [],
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
            console.log('Created blob URL:', url)
            resolve(url)
          } else {
            console.log('Failed to create blob')
            reject(new Error('Failed to create blob'))
          }
        },
        'image/jpeg',
        0.9,
      )
    })
  }, [completedCrop, scale])

  const handleSave = async () => {
    console.log('handleSave called')
    try {
      isLoadingRef.current = true
      const croppedImageUrl = await getCroppedImg()
      console.log('Got cropped image URL:', croppedImageUrl)

      if (croppedImageUrl) {
        onCropComplete(croppedImageUrl)
        onClose()
      } else {
        alert('Failed to crop image. Please try again.')
      }
    } catch (error) {
      alert('Error cropping image. Please try again.')
    } finally {
      isLoadingRef.current = false
    }
  }

  React.useEffect(() => {
    if (isOpen) {
      setScale(1)
      setCrop(undefined)
      setCompletedCrop(undefined)
    }
  }, [isOpen])

  return (
    <>
      <Modal
        title="ضبط الصورة"
        actionButtonTitle="حفظ الصورة"
        cancelButtonTitle="الغاء"
        isOpen={isOpen}
        onClose={onClose}
        onAction={handleSave}
        isLoading={isLoadingRef.current}
      >
        <div className="relative rounded-lg overflow-hidden flex-1 min-h-0 flex items-center justify-center">
          <div className="w-full h-full flex items-center justify-center ">
            <ReactCrop
              crop={crop}
              onChange={(_, percentCrop) => setCrop(percentCrop)}
              onComplete={(c) => {
                console.log('Crop completed:', c)
                setCompletedCrop(c)
              }}
              aspect={16 / 9}
              minWidth={100}
              minHeight={56}
              className="max-w-full max-h-full"
            >
              <img
                ref={imgRef}
                alt="Crop me"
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
