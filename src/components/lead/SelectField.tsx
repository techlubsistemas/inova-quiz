import { forwardRef, type SelectHTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

interface Option {
  value: string
  label: string
}

interface SelectFieldProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string
  options: ReadonlyArray<Option>
  optional?: boolean
  error?: string
  placeholder?: string
}

export const SelectField = forwardRef<HTMLSelectElement, SelectFieldProps>(
  (
    { label, options, optional, placeholder = 'Selecione', error, id, className, ...props },
    ref,
  ) => {
    const fieldId = id ?? props.name
    return (
      <div className="flex flex-col gap-1.5">
        <label htmlFor={fieldId} className="text-sm font-medium text-foreground">
          {label}
          {optional && (
            <span className="ml-1 text-muted-foreground">(opcional)</span>
          )}
        </label>
        <select
          ref={ref}
          id={fieldId}
          aria-invalid={Boolean(error)}
          className={cn(
            'h-12 w-full rounded-xl border-2 border-border bg-card px-3 text-foreground',
            'transition-colors focus-visible:border-primary focus-visible:outline-none',
            error && 'border-danger focus-visible:border-danger',
            className,
          )}
          {...props}
        >
          <option value="">{placeholder}</option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        {error && <span className="text-xs text-danger">{error}</span>}
      </div>
    )
  },
)
SelectField.displayName = 'SelectField'
