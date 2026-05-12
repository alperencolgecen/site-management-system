import { Warehouse, Layers, Gauge, Ruler } from 'lucide-react';
import { StandardModulePage } from '../_shared/StandardModulePage';
import { durumBadge } from '../_shared/durumBadge';

const data: Record<string, unknown>[] = [
  { id: 1, kod: 'DEP-A1', site: 'Güneş Sitesi', tur: 'Kapalı', alanM2: 120, doluluk: 78, durum: 'Aktif', sorumlu: 'Ahmet Yılmaz' },
  { id: 2, kod: 'DEP-B2', site: 'Güneş Sitesi', tur: 'Açık', alanM2: 45, doluluk: 45, durum: 'Aktif', sorumlu: 'Mehmet Kaya' },
  { id: 3, kod: 'DEP-DZ1', site: 'Deniz Sitesi', tur: 'Soğuk Hava', alanM2: 35, doluluk: 92, durum: 'Bakımda', sorumlu: 'Ayşe Demir' },
  { id: 4, kod: 'DEP-OR1', site: 'Orman Sitesi', tur: 'Kapalı', alanM2: 200, doluluk: 61, durum: 'Aktif', sorumlu: 'Hasan Öztürk' },
  { id: 5, kod: 'DEP-YR-SP', site: 'Yıldız Residence', tur: 'Teknik', alanM2: 28, doluluk: 33, durum: 'Pasif', sorumlu: 'Zeynep Şahin' },
];

export default function DepolarPage() {
  const ortDoluluk = Math.round(data.reduce((a, r) => a + (r.doluluk as number), 0) / data.length);
  return (
    <StandardModulePage
      title="Depolar"
      subtitle="Alan, doluluk ve sorumlu — depo envanterini karmaşık formlara bölmeden görün."
      newButtonLabel="Depo tanımı"
      accentColor="#22d3ee"
      modalFieldPriority={['kod', 'site', 'doluluk', 'durum', 'tur']}
      modalTitle="Depo detayı"
      searchPlaceholder="Kod, site veya sorumlu ara..."
      data={data}
      stats={[
        { label: 'Depo', value: data.length, icon: <Warehouse className="w-4 h-4" /> },
        { label: 'Aktif', value: data.filter((r) => r.durum === 'Aktif').length, icon: <Layers className="w-4 h-4" /> },
        {
          label: 'Ort. doluluk',
          value: `${ortDoluluk}%`,
          hint: 'Tüm depolar',
          icon: <Gauge className="w-4 h-4" />,
          cardClass: 'bg-gradient-to-br from-cyan-500/10 to-transparent border-cyan-500/25',
        },
        {
          label: 'Alan toplamı',
          value: `${data.reduce((a, r) => a + (r.alanM2 as number), 0)} m²`,
          icon: <Ruler className="w-4 h-4" />,
        },
      ]}
      filters={[
        {
          id: 'site',
          label: 'site',
          options: ['Güneş Sitesi', 'Deniz Sitesi', 'Orman Sitesi', 'Yıldız Residence'],
          match: (row, v) => row.site === v,
        },
        {
          id: 'durum',
          label: 'durum',
          options: ['Aktif', 'Bakımda', 'Pasif'],
          match: (row, v) => row.durum === v,
        },
      ]}
      columns={[
        { key: 'kod', title: 'Kod' },
        { key: 'site', title: 'Site' },
        { key: 'tur', title: 'Tür' },
        { key: 'alanM2', title: 'm²' },
        {
          key: 'doluluk',
          title: 'Doluluk',
          render: (row) => {
            const pct = Number(row.doluluk);
            return (
              <div className="flex items-center gap-2 min-w-[7rem]">
                <div className="flex-1 h-2 rounded-full bg-white/[0.08] overflow-hidden max-w-[5rem]">
                  <div className="h-full rounded-full bg-cyan-500/70" style={{ width: `${pct}%` }} />
                </div>
                <span className="text-sm text-gray-300 tabular-nums">{pct}%</span>
              </div>
            );
          },
        },
        { key: 'sorumlu', title: 'Sorumlu' },
        { key: 'durum', title: 'Durum', render: (row) => durumBadge(String(row.durum)) },
      ]}
    />
  );
}
