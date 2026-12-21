import type { AnyFieldApi } from '@tanstack/react-form'

export function FormFieldInfo({ field }: { field: AnyFieldApi }) {
  return (
    <>
      {field.state.meta.isTouched && !field.state.meta.isValid ? (
        <em className='text-destructive'>{field.state.meta.errors.map(e => e.message).join(',')}</em>
      ) : null}
      {field.state.meta.isValidating ? 'Validating...' : null}
    </>
  )
}