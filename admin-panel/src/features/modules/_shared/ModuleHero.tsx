import type { ReactNode } from 'react';

interface ModuleHeroProps {
  title: string;
  subtitle?: string;
  accentColor?: string;
  badge?: string;
  actions?: ReactNode;
}

export function ModuleHero({
  title,
  subtitle,
  accentColor = '#6366F1',
  badge = 'Yönetim modülü',
  actions,
}: ModuleHeroProps) {
  return (
    <div
      className="relative overflow-hidden rounded-2xl border border-white/[0.07] bg-gradient-to-br from-[#12131a] via-[#0f1016] to-[#0b0c10] p-6 sm:p-8"
      style={{ boxShadow: `0 0 0 1px ${accentColor}18, 0 20px 50px -24px ${accentColor}33` }}
    >
      <div
        className="absolute -right-16 -top-16 h-48 w-48 rounded-full blur-3xl opacity-30"
        style={{ background: accentColor }}
      />
      <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-gray-400">
            <span className="h-1.5 w-1.5 rounded-full shrink-0" style={{ background: accentColor }} />
            {badge}
          </div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">{title}</h1>
          {subtitle && <p className="text-sm leading-relaxed text-gray-400">{subtitle}</p>}
        </div>
        {actions && <div className="flex flex-wrap gap-3">{actions}</div>}
      </div>
    </div>
  );
}
