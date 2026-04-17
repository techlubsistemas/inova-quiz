import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react'
import { cn } from '@/lib/cn'

interface CheckboxFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'children'> {
  children: ReactNode
  error?: string
}

export const CheckboxField = forwardRef<HTMLInputElement, CheckboxFieldProps>(
  ({ children, error, id, className, ...props }, ref) => {
    const fieldId = id ?? props.name
    return (
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor={fieldId}
          className="flex cursor-pointer items-start gap-3"
        >
          <input
            ref={ref}
            id={fieldId}
            type="checkbox"
            aria-invalid={Boolean(error)}
            className={cn(
              'mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded border-2 border-border accent-primary',
              className,
            )}
            {...props}
          />
          <span className="text-xs leading-relaxed text-muted-foreground">
            {children}
          </span>
        </label>
        {error && <span className="text-xs text-danger">{error}</span>}
      </div>
    )
  },
)
CheckboxField.displayName = 'CheckboxField'
