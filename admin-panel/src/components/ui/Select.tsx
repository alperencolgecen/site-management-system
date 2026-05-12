import React, { forwardRef } from 'react';
import { clsx } from 'clsx';
import { ChevronDown } from 'lucide-react';

interface SelectOption {
  value: string | number;
  label: string;
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: SelectOption[];
  accentColor?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, options, accentColor = '#6366F1', className, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-gray-400 mb-1.5">
            {label}
          </label>
        )}
        <div className="relative">
          <select
            ref={ref}
            className={clsx(
              'w-full bg-white/5 border rounded-lg px-4 py-2.5 text-sm text-white appearance-none',
              'transition-all duration-200 outline-none focus:ring-2 focus:ring-opacity-20',
              error ? 'border-red-500 focus:ring-red-500' : 'border-white/10 focus:border-transparent',
              className
            )}
            style={{ ['--tw-ring-color' as string]: error ? undefined : accentColor }}
            {...props}
          >
            {options.map((option) => (
              <option key={option.value} value={option.value} className="bg-[#151621]">
                {option.label}
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
        </div>
        {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
      </div>
    );
  }
);

Select.displayName = 'Select';
