import { Container } from '@/components/shared/Container'
import HeaderBreadcrumb from '@/components/shared/HeaderBreadcrumb'
import useUsersCreationPage from './useUsersCreationPage'
import {
  FormInput,
  FormSelect,
  FormRadioGroup,
  FormSwitch,
  FormCheckbox,
  FormDatePicker,
} from '@/components/shared/form'

const UsersCreationPage = () => {
  const { breadcrumbs } = useUsersCreationPage()
  return (
    <Container className="max-w-6xl h-full my-4">
      <HeaderBreadcrumb breadcrumbs={breadcrumbs} />
      <div className="w-full bg-white rounded-[6px] shadow-sm border border-gray-100 h-full flex flex-col p-6">
        {/* الحقول الأساسية */}
        <form className="grid grid-cols-2 gap-x-4 gap-y-4">
          <FormInput label="الاسم كامل" required className="col-span-2" />
          <FormInput label="رقم الجوال" required />
          <FormInput label="البريد الإلكتروني" required />
          <FormSelect
            label="الدولة"
            options={[{ label: 'فلسطين', value: 'palestine' }]}
          />

          <FormSelect
            label="المدينة"
            options={[{ label: 'نابلس', value: 'nablus' }]}
          />
          <FormInput label="رقم الهوية" />
          <FormDatePicker label="تاريخ الميلاد" placeholder="اختر التاريخ" />
          <FormSelect
            label="المستوى التعليمي"
            options={[{ label: 'فلسطين', value: 'palestine' }]}
            className="col-span-1"
          />

          <FormRadioGroup
            label="الجنس"
            options={[
              { label: 'ذكر', value: 'male' },
              { label: 'أنثى', value: 'female' },
            ]}
            required
            className="col-span-2"
            isRtl
          />
          {/* نوع المستخدم */}
          {/* vertical */}
          <div className="flex flex-col gap-1.5 col-span-2">
            <label>نوع المستخدم</label>
            <div className="flex items-center gap-10">
              <FormCheckbox type="checkbox" label="طالب" onChange={() => {}} />
              <FormCheckbox type="checkbox" label="طالب" onChange={() => {}} />
              <FormCheckbox type="checkbox" label="طالب" onChange={() => {}} />
              <FormCheckbox type="checkbox" label="طالب" onChange={() => {}} />
            </div>
          </div>
          <FormInput label="كلمة المرور" type="password" required />
          <FormInput label="تأكيد كلمة المرور" type="password" required />
          <div className="flex gap-2 col-span-2 mt-6">
            <button type="submit" className="btn btn-primary">
              حفظ
            </button>
            <button type="button" className="btn btn-secondary">
              إلغاء
            </button>
          </div>
        </form>
      </div>
    </Container>
  )
}

export default UsersCreationPage
