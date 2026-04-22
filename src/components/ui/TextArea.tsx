import { forwardRef, useId, type TextareaHTMLAttributes } from 'react';

export interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
  hint?: string;
  showCounter?: boolean;
}

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(function TextArea(
  { label, error, hint, id, className = '', maxLength, showCounter, value, rows = 4, ...rest },
  ref,
) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const describedById = error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined;
  const displayCounter = showCounter ?? typeof maxLength === 'number';
  const currentLength = typeof value === 'string' ? value.length : undefined;

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={inputId} className="text-sm font-medium text-neutral-700">
          {label}
        </label>
        {displayCounter && typeof maxLength === 'number' && (
          <span
            className={[
              'text-xs tabular-nums',
              currentLength !== undefined && currentLength > maxLength * 0.9
                ? 'text-warning-700'
                : 'text-neutral-500',
            ]
              .filter(Boolean)
              .join(' ')}
            aria-live="polite"
          >
            {currentLength ?? 0} / {maxLength}
          </span>
        )}
      </div>
      <textarea
        ref={ref}
        id={inputId}
        rows={rows}
        maxLength={maxLength}
        value={value}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedById}
        className={[
          'w-full px-3 py-2 text-base bg-white rounded-sm resize-y',
          'border transition-colors duration-150',
          'min-h-[88px] max-h-[320px]',
          'font-sans leading-relaxed',
          error
            ? 'border-error-500 focus:border-error-600 focus:ring-2 focus:ring-error-100'
            : 'border-neutral-300 focus:border-primary-600 focus:ring-2 focus:ring-primary-100',
          'focus:outline-none',
          'placeholder:text-neutral-400',
          'disabled:bg-neutral-100 disabled:text-neutral-500 disabled:cursor-not-allowed',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
        {...rest}
      />
      {error && (
        <p id={`${inputId}-error`} className="text-sm text-error-700">
          {error}
        </p>
      )}
      {!error && hint && (
        <p id={`${inputId}-hint`} className="text-sm text-neutral-500">
          {hint}
        </p>
      )}
    </div>
  );
});
