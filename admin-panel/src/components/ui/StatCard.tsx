import { clsx } from 'clsx';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface StatCardProps {
    title: string;
    value: number;
    icon: React.ReactNode;
    format?: 'number' | 'currency' | 'percentage';
    change?: number;
    trend?: 'up' | 'down';
    variant?: 'default' | 'warning' | 'success';
}

export function StatCard({
    title,
    value,
    icon,
    format = 'number',
    change,
    trend,
    variant = 'default'
}: StatCardProps) {
    const formattedValue = format === 'currency'
        ? new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(value)
        : format === 'percentage'
            ? `%${value}`
            : new Intl.NumberFormat('tr-TR').format(value);

    return (
        <div className={clsx(
            'rounded-xl p-6 border',
            variant === 'default' && 'bg-gray-900 border-gray-800',
            variant === 'warning' && 'bg-amber-950/30 border-amber-900/50',
            variant === 'success' && 'bg-green-950/30 border-green-900/50',
        )}>
            <div className="flex items-center justify-between mb-4">
                <div className={clsx(
                    'p-2 rounded-lg',
                    variant === 'default' && 'bg-primary-500/20 text-primary-400',
                    variant === 'warning' && 'bg-amber-500/20 text-amber-400',
                    variant === 'success' && 'bg-green-500/20 text-green-400',
                )}>
                    {icon}
                </div>
                {change !== undefined && trend && (
                    <div className={clsx(
                        'flex items-center gap-1 text-sm',
                        trend === 'up' ? 'text-green-400' : 'text-red-400'
                    )}>
                        {trend === 'up' ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                        <span>{change > 0 ? '+' : ''}{change}%</span>
                    </div>
                )}
            </div>
            <div className="text-2xl font-bold text-white mb-1">{formattedValue}</div>
            <div className="text-sm text-gray-400">{title}</div>
        </div>
    );
}
