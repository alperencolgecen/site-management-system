import React from 'react';
import { clsx } from 'clsx';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    isLoading?: boolean;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ variant = 'primary', size = 'md', isLoading, leftIcon, rightIcon, className, children, disabled, ...props }, ref) => {
        return (
            <button
                ref={ref}
                className={clsx(
                    // Base styles
                    'inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200',
                    'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900',

                    // Variant styles
                    variant === 'primary' && [
                        'bg-primary-600 text-white hover:bg-primary-500',
                        'focus:ring-primary-500',
                        'disabled:bg-primary-900 disabled:text-primary-400',
                    ],
                    variant === 'secondary' && [
                        'bg-gray-800 text-gray-200 hover:bg-gray-700',
                        'border border-gray-700',
                        'focus:ring-gray-500',
                    ],
                    variant === 'danger' && [
                        'bg-red-600 text-white hover:bg-red-500',
                        'focus:ring-red-500',
                    ],
                    variant === 'ghost' && [
                        'bg-transparent text-gray-300 hover:bg-white/10',
                        'focus:ring-gray-500',
                    ],

                    // Size styles
                    size === 'sm' && 'px-3 py-1.5 text-sm',
                    size === 'md' && 'px-4 py-2 text-sm',
                    size === 'lg' && 'px-6 py-3 text-base',

                    // Loading state
                    isLoading && 'opacity-70 cursor-wait',

                    className
                )}
                disabled={disabled || isLoading}
                {...props}
            >
                {isLoading && (
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-current" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                )}
                {!isLoading && leftIcon && <span className="mr-2">{leftIcon}</span>}
                {children}
                {rightIcon && <span className="ml-2">{rightIcon}</span>}
            </button>
        );
    }
);

Button.displayName = 'Button';
