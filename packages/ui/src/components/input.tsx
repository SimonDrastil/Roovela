import clsx from 'clsx';
import { forwardRef } from 'react';

export type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  hint?: string;
  error?: string;
};

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, hint, error, id, ...props }, ref) => {
    const inputId = id ?? props.name ?? undefined;

    return (
      <div className={clsx('flex w-full flex-col gap-1 text-sm', className)}>
        {label ? (
          <label htmlFor={inputId} className="font-medium text-gray-700">
            {label}
          </label>
        ) : null}
        <input
          ref={ref}
          id={inputId}
          className={clsx(
            'w-full rounded-2xl border border-white/30 bg-white/70 px-3 py-2 text-sm text-black shadow-glass transition focus:outline-none focus-visible:ring-4 focus-visible:ring-black/25',
            error && 'border-red-400'
          )}
          {...props}
        />
        {(hint || error) && (
          <p className={clsx('text-xs', error ? 'text-red-500' : 'text-gray-500')}>{error ?? hint}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
