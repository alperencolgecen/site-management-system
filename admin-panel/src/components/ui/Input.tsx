import React from 'react';
import { clsx } from 'clsx';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    helperText?: string;
    icon?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
    ({ label, error, helperText, icon, className, id, ...props }, ref) => {
        const defaultId = React.useId();
        const inputId = id || defaultId;

        return (
            <div className="w-full">
                {label && (
                    <label htmlFor={inputId} className="block text-sm font-medium text-gray-300 mb-1.5">
                        {label}
                    </label>
                )}
                <div className="relative">
                    {icon && (
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-500">
                            {icon}
                        </div>
                    )}
                    <input
                        ref={ref}
                        id={inputId}
                        className={clsx(
                            'block w-full rounded-lg bg-gray-800 border bg-clip-padding',
                            'px-3 py-2 text-sm text-white placeholder-gray-500',
                            'focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all duration-200',
                            icon && 'pl-10',
                            error
                                ? 'border-red-500/50 focus:ring-red-500 focus:border-red-500'
                                : 'border-gray-700 focus:border-primary-500',
                            className
                        )}
                        {...props}
                    />
                </div>
                {(error || helperText) && (
                    <p className={clsx('mt-1.5 text-sm', error ? 'text-red-400' : 'text-gray-400')}>
                        {error || helperText}
                    </p>
                )}
            </div>
        );
    }
);

Input.displayName = 'Input';
