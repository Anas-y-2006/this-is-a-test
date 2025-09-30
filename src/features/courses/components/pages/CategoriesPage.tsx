import { useTranslation } from 'react-i18next'
import { useState } from 'react'
import { CategoryCreationModal } from '../CategoryCreationModal'
import { useCategoryColumns } from '../../hooks/useCategoryColumns'
import type { Category, CourseCategoryFormData } from '../../types/category'
import { DataTable, EmptyState, Header } from '@/components/shared'
import { PageLayout } from '@/components/layout/PageLayout'
import { Separator } from '@/components/ui'

export function CategoriesPage() {
  const { t } = useTranslation()
  const [isCategoryCreationModelOpen, setIsCategoryCreationModelOpen] =
    useState(false)
  const [isCreating, setIsCreating] = useState(false)
  const [categories, setCategories] = useState<Array<Category>>([
    {
      id: 1,
      name: 'تجويد القرآن الكريم',
      description: 'دروس في تعلم أحكام التجويد وتطبيقها',
    },
    {
      id: 2,
      name: 'الفقه الإسلامي',
      description: 'دراسة أحكام الفقه والعبادات',
    },
    {
      id: 3,
      name: 'السيرة النبوية',
      description: 'تعلم سيرة النبي محمد صلى الله عليه وسلم',
    },
  ])

  const columns = useCategoryColumns()

  const handleCloseDialog = () => {
    setIsCategoryCreationModelOpen(false)
  }

  const handleOpenDialog = () => {
    setIsCategoryCreationModelOpen(true)
  }

  const handleSubmitCategory = async (formData: CourseCategoryFormData) => {
    try {
      setIsCreating(true)

      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 1500))

      // Create new category with dummy data
      const newCategory: Category = {
        id: categories.length + 1,
        name: formData.name,
        description: formData.description,
      }

      setCategories((prev) => [...prev, newCategory])

      setIsCategoryCreationModelOpen(false)

      console.log('Category created successfully:', newCategory)
      alert(`تم إنشاء الفئة "${formData.name}" بنجاح!`)
    } catch (error) {
      console.error('Error creating category:', error)
      alert('حدث خطأ أثناء إنشاء الفئة. يرجى المحاولة مرة أخرى.')
    } finally {
      setIsCreating(false)
    }
  }

  return (
    <>
      <Header
        title={t('categories.header.title')}
        description={t('categories.header.description')}
        buttonText={t('categories.header.button')}
        onButtonClick={handleOpenDialog}
      />

      <Separator className="w-full h-px  bg-[#2f2b3d38]" />

      {categories.length > 0 ? (
        <PageLayout>
          <DataTable columns={columns} data={categories} />
        </PageLayout>
      ) : (
        <EmptyState
          title={t('emptyState.categories.title')}
          description={t('emptyState.categories.description')}
          buttonText={t('emptyState.categories.button')}
          onButtonClick={handleOpenDialog}
        />
      )}

      <CategoryCreationModal
        isOpen={isCategoryCreationModelOpen}
        onClose={handleCloseDialog}
        onSubmit={handleSubmitCategory}
        isLoading={isCreating}
      />
    </>
  )
}
