export interface AttachmentDto {
  entity: string | null
  parentId: number
  attachmentId: number
}

export interface AttachmentResponseDto {
  id: number
  entity: string | null
  parentId: number
  attachmentId: number
  addedOn: string
  createdOn: string
  modifiedOn: string | null
  deletedOn: string | null
  isDeleted: boolean
}

export interface AttachmentFormData {
  entity: string
  parentId: number
  file: File
}

export interface AttachmentUploadData {
  entity: string
  parentId: number
  attachmentId: number
}