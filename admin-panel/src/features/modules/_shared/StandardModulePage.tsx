import { useMemo, useState, type ReactNode } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Search, Plus, Edit2, Eye, Filter, Trash2, Download } from 'lucide-react';
import { clsx } from 'clsx';
import { fieldLabel, formatDetailValue } from './moduleUi';
import { ModuleHero } from './ModuleHero';

export type ModuleFilter<T extends Record<string, unknown>> = {
  id: string;
  label: string;
  allLabel?: string;
  options: string[];
  match: (row: T, value: string) => boolean;
};

export type ModuleStat = {
  label: string;
  value: number | string;
  hint?: string;
  cardClass?: string;
  icon?: ReactNode;
};

export type ModuleColumn<T extends Record<string, unknown>> = {
  key: string;
  title: string;
  render?: (row: T) => ReactNode;
};

export interface StandardModulePageProps<T extends Record<string, unknown>> {
  title: string;
  subtitle?: string;
  newButtonLabel?: string;
  secondaryActionLabel?: string;
  accentColor?: string;
  data: T[];
  searchPlaceholder?: string;
  customSearch?: (row: T, query: string) => boolean;
  searchKeys?: (keyof T)[];
  filters?: ModuleFilter<T>[];
  stats: ModuleStat[];
  statsColumns?: 2 | 3 | 4 | 5;
  columns: ModuleColumn<T>[];
  modalTitle?: string;
  /** Modalda önce gösterilecek alan anahtarları */
  modalFieldPriority?: string[];
  /** Türkçe alan başlığı geçersiz kılma */
  fieldLabels?: Record<string, string>;
  renderModal?: (row: T) => ReactNode;
  showActions?: boolean;
  showExportHint?: boolean;
}

export function StandardModulePage<T extends Record<string, unknown>>({
  title,
  subtitle,
  newButtonLabel = 'Yeni Ekle',
  secondaryActionLabel = 'Dışa aktar',
  accentColor = '#6366F1',
  data,
  searchPlaceholder = 'Ara...',
  customSearch,
  searchKeys,
  filters = [],
  stats,
  statsColumns = 4,
  columns,
  modalTitle = 'Kayıt Detayı',
  modalFieldPriority,
  fieldLabels,
  renderModal,
  showActions = true,
  showExportHint = true,
}: StandardModulePageProps<T>) {
  const [search, setSearch] = useState('');
  const [filterState, setFilterState] = useState<Record<string, string>>(() =>
    Object.fromEntries(filters.map((f) => [f.id, '']))
  );
  const [modalOpen, setModalOpen] = useState(false);
  const [selected, setSelected] = useState<T | null>(null);

  const accentBg = `${accentColor}14`;
  const accentBorder = `${accentColor}2a`;

  const filtered = useMemo(() => {
    return data.filter((row) => {
      const matchSearch = customSearch
        ? customSearch(row, search)
        : defaultSearch(row, search, searchKeys);
      if (!matchSearch) return false;
      for (const f of filters) {
        const v = filterState[f.id];
        if (v && !f.match(row, v)) return false;
      }
      return true;
    });
  }, [data, search, customSearch, searchKeys, filters, filterState]);

  type ColDef = { key: string; title: string; render: (row: T) => ReactNode };

  const tableColumns: ColDef[] = [
    ...columns.map((c) => ({
      key: c.key,
      title: c.title,
      render: (row: T) => (c.render ? c.render(row) : formatDetailValue(row[c.key as keyof T])),
    })),
    ...(showActions
      ? [
          {
            key: 'islemler',
            title: 'İşlemler',
            render: (row: T) => (
              <div className="flex items-center justify-end gap-1" onClick={(e) => e.stopPropagation()}>
                <Button
                  variant="ghost"
                  size="sm"
                  type="button"
                  onClick={() => {
                    setSelected(row);
                    setModalOpen(true);
                  }}
                >
                  <Eye className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="sm" type="button">
                  <Edit2 className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="sm" type="button" className="text-red-400/90 hover:text-red-300">
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ),
          },
        ]
      : []),
  ];

  const gridCols =
    statsColumns === 2
      ? 'grid-cols-2'
      : statsColumns === 3
        ? 'grid-cols-2 lg:grid-cols-3'
        : statsColumns === 5
          ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5'
          : 'grid-cols-2 lg:grid-cols-4';

  const modalKeys = selected
    ? sortModalKeys(Object.keys(selected).filter((k) => typeof k === 'string'), modalFieldPriority)
    : [];

  const heroLine = selected
    ? modalFieldPriority
        ?.map((k) => selected[k as keyof T])
        .find((v) => v !== undefined && v !== null && String(v).trim() !== '')
    : undefined;

  return (
    <div className="space-y-8">
      <ModuleHero
        title={title}
        subtitle={subtitle}
        accentColor={accentColor}
        actions={
          <>
            {showExportHint && (
              <Button variant="secondary" type="button" leftIcon={<Download className="w-4 h-4" />}>
                {secondaryActionLabel}
              </Button>
            )}
            <Button variant="primary" type="button" leftIcon={<Plus className="w-4 h-4" />}>
              {newButtonLabel}
            </Button>
          </>
        }
      />

      {/* KPI */}
      <div className={clsx('grid gap-4', gridCols)}>
        {stats.map((s, i) => (
          <div
            key={i}
            className={clsx(
              'group relative overflow-hidden rounded-xl border px-5 py-4 transition-colors',
              'border-white/[0.08] bg-[#13141c]/90 hover:border-white/[0.12]',
              'shadow-[0_18px_46px_-34px_rgba(0,0,0,0.85)]',
              s.cardClass
            )}
          >
            {s.icon && (
              <div
                className="absolute right-3 top-3 rounded-lg border p-2 transition-colors group-hover:brightness-110"
                style={{ backgroundColor: accentBg, borderColor: accentBorder, color: accentColor }}
              >
                {s.icon}
              </div>
            )}
            <div className="pr-14">
              <div className="text-2xl font-semibold tabular-nums text-white">{s.value}</div>
              <div className="mt-1 text-xs font-medium text-gray-500">{s.label}</div>
              {s.hint && <div className="mt-2 text-[11px] leading-snug text-gray-600">{s.hint}</div>}
            </div>
          </div>
        ))}
      </div>

      {/* Tablo kartı */}
      <Card className="border-white/[0.06] bg-[#0f1016]/95">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-sm font-semibold text-white">Kayıtlar</h2>
            <p className="text-xs text-gray-500 mt-0.5">
              {filtered.length} sonuç
              {data.length !== filtered.length ? ` (toplam ${data.length})` : ''}
            </p>
          </div>
        </div>
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 pointer-events-none" />
            <Input
              placeholder={searchPlaceholder}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 border-white/[0.08] bg-white/[0.03]"
            />
          </div>
          <div className="flex flex-wrap gap-3 items-center">
            {filters.map((f) => (
              <Select
                key={f.id}
                accentColor={accentColor}
                className="min-w-[148px]"
                value={filterState[f.id] ?? ''}
                onChange={(e) => setFilterState((prev) => ({ ...prev, [f.id]: e.target.value }))}
                options={[
                  { value: '', label: f.allLabel ?? `Tüm ${f.label}` },
                  ...f.options.map((o) => ({ value: o, label: o })),
                ]}
              />
            ))}
            <Button variant="secondary" leftIcon={<Filter className="w-4 h-4" />} type="button">
              Filtrele
            </Button>
          </div>
        </div>
        <div className="rounded-xl border border-white/[0.05] overflow-hidden">
          <Table<T>
            columns={tableColumns}
            data={filtered}
            accentColor={accentColor}
            onRowClick={(row) => {
              setSelected(row);
              setModalOpen(true);
            }}
          />
        </div>
      </Card>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={modalTitle} size="lg" accentColor={accentColor}>
        {selected &&
          (renderModal ? (
            renderModal(selected)
          ) : (
            <div className="space-y-6">
              {modalFieldPriority?.length &&
              heroLine !== undefined &&
              String(heroLine).trim() !== '' ? (
                <div
                  className="rounded-xl border border-white/[0.08] bg-gradient-to-br from-white/[0.04] to-transparent p-4"
                  style={{ borderLeftColor: accentColor, borderLeftWidth: 3 }}
                >
                  <p className="text-[11px] font-medium uppercase tracking-wider text-gray-500">Özet</p>
                  <p className="mt-1 text-lg font-medium text-white leading-snug">{formatDetailValue(heroLine)}</p>
                  {'id' in selected && selected.id !== undefined && (
                    <p className="mt-2 text-xs text-gray-500">Kayıt #{formatDetailValue(selected.id)}</p>
                  )}
                </div>
              ) : null}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {modalKeys.map((k) => (
                  <div
                    key={k}
                    className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2.5"
                  >
                    <div className="text-[10px] font-semibold uppercase tracking-wide text-gray-500">
                      {fieldLabel(k, fieldLabels)}
                    </div>
                    <div className="mt-1 text-sm text-gray-100 leading-relaxed break-words">
                      {formatDetailValue(selected[k as keyof T])}
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex justify-end gap-3 pt-2 border-t border-white/[0.06]">
                <Button variant="secondary" type="button" onClick={() => setModalOpen(false)}>
                  Kapat
                </Button>
                <Button variant="primary" leftIcon={<Edit2 className="w-4 h-4" />} type="button">
                  Düzenle
                </Button>
              </div>
            </div>
          ))}
      </Modal>
    </div>
  );
}

function defaultSearch<T extends Record<string, unknown>>(row: T, q: string, keys?: (keyof T)[]): boolean {
  const needle = q.trim().toLowerCase();
  if (!needle) return true;
  const pool = keys?.length ? keys.map((k) => row[k]) : Object.values(row);
  return pool.some((val) => {
    if (val === null || val === undefined) return false;
    if (Array.isArray(val)) return val.some((x) => String(x).toLowerCase().includes(needle));
    return String(val).toLowerCase().includes(needle);
  });
}

function sortModalKeys(keys: string[], priority?: string[]): string[] {
  const p = priority ?? [];
  const rest = keys.filter((k) => !p.includes(k)).sort((a, b) => a.localeCompare(b, 'tr'));
  return [...p.filter((k) => keys.includes(k)), ...rest];
}
