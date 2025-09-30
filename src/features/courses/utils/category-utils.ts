import type { Category, CategoryDto, CategoryResponseDto } from '../types'

export const transformCategoryResponse = (
  categoryResponse: CategoryResponseDto,
): Category => {
  return {
    id: categoryResponse.categoryId,
    name: categoryResponse.categoryName || '',
    description: categoryResponse.categoryDescription,
    createdOn: categoryResponse.createdOn,
    modifiedOn: categoryResponse.modifiedOn,
    deletedOn: categoryResponse.deletedOn,
  }
}

export const transformCategoryForSubmit = (
  category: Partial<Category>,
): CategoryDto => {
  return {
    categoryName: category.name || null,
    categoryDescription: category.description || null,
  }
}

export const getCategoryDisplayName = (
  category: Category | CategoryResponseDto,
): string => {
  const name = 'categoryId' in category ? category.categoryName : category.name
  return name || 'Untitled Category'
}

export const getCategoryWithDescription = (
  category: Category | CategoryResponseDto,
): string => {
  const name = getCategoryDisplayName(category)
  const description =
    'categoryId' in category
      ? category.categoryDescription
      : category.description

  if (description && description.trim()) {
    return `${name} - ${description}`
  }

  return name
}

export const validateCategoryData = (
  category: Partial<CategoryDto>,
): Array<string> => {
  const errors: Array<string> = []

  if (!category.categoryName?.trim()) {
    errors.push('Category name is required')
  }

  if (category.categoryName && category.categoryName.length > 255) {
    errors.push('Category name must not exceed 255 characters')
  }

  if (
    category.categoryDescription &&
    category.categoryDescription.length > 1000
  ) {
    errors.push('Category description must not exceed 1000 characters')
  }

  return errors
}

export const sortCategoriesByName = (
  categories: Array<Category | CategoryResponseDto>,
): Array<Category | CategoryResponseDto> => {
  return categories.slice().sort((a, b) => {
    const nameA = getCategoryDisplayName(a).toLowerCase()
    const nameB = getCategoryDisplayName(b).toLowerCase()
    return nameA.localeCompare(nameB)
  })
}
