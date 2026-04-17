import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react'
import { cn } from '@/lib/cn'

interface FieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  error?: string
  hint?: ReactNode
}

export const Field = forwardRef<HTMLInputElement, FieldProps>(
  ({ label, error, hint, id, className, ...props }, ref) => {
    const fieldId = id ?? props.name
    const errorId = error ? `${fieldId}-error` : undefined
    return (
      <div className="flex flex-col gap-1.5">
        <label htmlFor={fieldId} className="text-sm font-medium text-foreground">
          {label}
        </label>
        <input
          ref={ref}
          id={fieldId}
          aria-invalid={Boolean(error)}
          aria-describedby={errorId}
          className={cn(
            'h-12 w-full rounded-xl border-2 border-border bg-card px-4 text-foreground',
            'placeholder:text-muted-foreground',
            'transition-colors focus-visible:border-primary focus-visible:outline-none',
            error && 'border-danger focus-visible:border-danger',
            className,
          )}
          {...props}
        />
        {error ? (
          <span id={errorId} className="text-xs text-danger">
            {error}
          </span>
        ) : hint ? (
          <span className="text-xs text-muted-foreground">{hint}</span>
        ) : null}
      </div>
    )
  },
)
Field.displayName = 'Field'
