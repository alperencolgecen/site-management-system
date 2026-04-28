import React from 'react';
import { clsx } from 'clsx';

interface CardProps {
    title?: React.ReactNode;
    actions?: React.ReactNode;
    className?: string;
    children: React.ReactNode;
}

export function Card({ title, actions, className, children }: CardProps) {
    return (
        <div className={clsx('bg-gray-900 border border-gray-800 rounded-xl overflow-hidden shadow-sm', className)}>
            {(title || actions) && (
                <div className="flex items-center justify-between p-4 lg:p-6 border-b border-gray-800">
                    {title && <h3 className="text-lg font-medium text-white">{title}</h3>}
                    {actions && <div>{actions}</div>}
                </div>
            )}
            <div className="p-4 lg:p-6">
                {children}
            </div>
        </div>
    );
}
