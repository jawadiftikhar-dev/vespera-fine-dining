import { useId, type InputHTMLAttributes, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react'
import { cn } from '../../lib/format'

interface FieldProps {
  label: string
  error?: string
  hint?: string
  light?: boolean
  optional?: boolean
}

export function Field({
  label,
  error,
  hint,
  light,
  optional,
  className,
  id,
  ...props
}: FieldProps & InputHTMLAttributes<HTMLInputElement>) {
  const generated = useId()
  const inputId = id ?? generated
  const describedBy = error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined
  return (
    <div className={className}>
      <label htmlFor={inputId} className={cn('field-label', light && 'text-ivory/65')}>
        {label}
        {optional && <span className="ml-2 normal-case tracking-normal">(optional)</span>}
      </label>
      <input
        id={inputId}
        className={cn('field', light && 'field-light')}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        {...props}
      />
      {hint && !error && (
        <span id={`${inputId}-hint`} className={cn('mt-1.5 block text-[11px]', light ? 'text-ivory/60' : 'text-ink-muted')}>
          {hint}
        </span>
      )}
      {error && (
        <span id={`${inputId}-error`} className="field-error" role="alert">
          {error}
        </span>
      )}
    </div>
  )
}

export function TextAreaField({
  label,
  error,
  hint,
  light,
  optional,
  className,
  id,
  ...props
}: FieldProps & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const generated = useId()
  const inputId = id ?? generated
  return (
    <div className={className}>
      <label htmlFor={inputId} className={cn('field-label', light && 'text-ivory/65')}>
        {label}
        {optional && <span className="ml-2 normal-case tracking-normal">(optional)</span>}
      </label>
      <textarea
        id={inputId}
        rows={4}
        className={cn('field resize-none', light && 'field-light')}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${inputId}-error` : undefined}
        {...props}
      />
      {hint && !error && <span className={cn('mt-1.5 block text-[11px]', light ? 'text-ivory/60' : 'text-ink-muted')}>{hint}</span>}
      {error && (
        <span id={`${inputId}-error`} className="field-error" role="alert">
          {error}
        </span>
      )}
    </div>
  )
}

export function SelectField({
  label,
  error,
  light,
  optional,
  className,
  children,
  id,
  ...props
}: FieldProps & SelectHTMLAttributes<HTMLSelectElement>) {
  const generated = useId()
  const inputId = id ?? generated
  return (
    <div className={className}>
      <label htmlFor={inputId} className={cn('field-label', light && 'text-ivory/65')}>
        {label}
        {optional && <span className="ml-2 normal-case tracking-normal">(optional)</span>}
      </label>
      <select
        id={inputId}
        className={cn('field appearance-none bg-[length:12px] bg-[right_0_center] bg-no-repeat pr-6', light && 'field-light')}
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%23929B83' fill='none' stroke-width='1.2'/%3E%3C/svg%3E\")",
        }}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${inputId}-error` : undefined}
        {...props}
      >
        {children}
      </select>
      {error && (
        <span id={`${inputId}-error`} className="field-error" role="alert">
          {error}
        </span>
      )}
    </div>
  )
}

export function Checkbox({
  label,
  error,
  light,
  className,
  id,
  ...props
}: { label: React.ReactNode; error?: string; light?: boolean; className?: string; id?: string } & InputHTMLAttributes<HTMLInputElement>) {
  const generated = useId()
  const inputId = id ?? generated
  return (
    <div className={className}>
      <label htmlFor={inputId} className="group flex cursor-pointer items-start gap-3">
        <span className="relative mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center border border-ink/30 transition-colors group-hover:border-gold">
          <input
            id={inputId}
            type="checkbox"
            className="peer absolute inset-0 h-4 w-4 cursor-pointer opacity-0"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? `${inputId}-error` : undefined}
            {...props}
          />
          <span className="pointer-events-none h-2 w-2 scale-0 bg-gold transition-transform duration-200 peer-checked:scale-100" />
        </span>
        <span className={cn('text-[12px] leading-relaxed', light ? 'text-ivory/65' : 'text-ink-muted')}>{label}</span>
      </label>
      {error && (
        <span id={`${inputId}-error`} className="field-error ml-7" role="alert">
          {error}
        </span>
      )}
    </div>
  )
}
