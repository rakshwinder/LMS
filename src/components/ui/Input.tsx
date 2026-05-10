import { InputHTMLAttributes, ReactNode } from 'react';
import { Text } from './Text';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  leftIcon?: ReactNode;
  variant?: 'default' | 'white';
}

export function Input({ label, error, leftIcon, className = '', id, variant = 'default', ...props }: InputProps) {
  const inputId =
    id ??
    (label
      ? label
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-+|-+$/g, '')
      : undefined);

  const isWhite = variant === 'white';

  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && (
        <Text
          as="label"
          size="sm"
          weight="medium"
          color="custom"
          htmlFor={inputId}
          className={isWhite ? 'text-white' : 'text-gray-700 dark:text-gray-300'}
        >
          {label}
        </Text>
      )}
      <div className="relative">
        {leftIcon && (
          <Text
            as="span"
            color="custom"
            className={`absolute left-3 top-1/2 -translate-y-1/2 ${isWhite ? 'text-white/70' : 'text-gray-400'}`}
          >
            {leftIcon}
          </Text>
        )}
        <input
          id={inputId}
          className={[
            'w-full rounded-lg border px-4 py-2.5 text-sm transition-colors duration-150',
            'focus:outline-none',
            isWhite
              ? 'bg-transparent border-white/30 text-white placeholder:text-white/50 focus:border-white'
              : 'bg-card text-foreground placeholder:text-gray-400 border-gray-300 dark:border-gray-600 focus:border-primary',
            error ? 'border-danger focus:ring-danger' : '',
            leftIcon ? 'pl-10' : '',
            className,
          ].filter(Boolean).join(' ')}
          {...props}
        />
      </div>
      {error && (
        <Text as="p" size="xs" color="custom" className="text-danger dark:text-danger">
          {error}
        </Text>
      )}
    </div>
  );
}
