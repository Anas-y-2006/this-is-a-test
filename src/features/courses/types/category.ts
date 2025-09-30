export interface CategoryResponseDto {
  categoryId: number
  categoryName: string | null
  categoryDescription: string | null
  createdOn: string
  modifiedOn: string | null
  deletedOn: string | null
}

export interface CategoryDto {
  categoryName: string | null
  categoryDescription: string | null
}

export interface Category {
  id: number
  name: string
  description: string | null
  createdOn?: string
  modifiedOn?: string | null
  deletedOn?: string | null
}

export interface CategoryFormData {
  categoryName: string
  categoryDescription?: string
}

export interface CourseCategoryFormData {
  name: string
  description: string
}
