import { Zap, Plug, ThermometerSnowflake, Power } from 'lucide-react';
import { StandardModulePage } from '../_shared/StandardModulePage';
import { durumBadge } from '../_shared/durumBadge';

const data: Record<string, unknown>[] = [
  { id: 1, kod: 'EM-A101', birim: 'A-101', tip: 'Elektrik', seriNo: 'SN-E-99431', sonOkuma: 18432, sonOkumaTarihi: '2025-05-01', durum: 'Aktif' },
  { id: 2, kod: 'SU-B205', birim: 'B-205', tip: 'Su', seriNo: 'SN-S-22109', sonOkuma: 942, sonOkumaTarihi: '2025-05-01', durum: 'Aktif' },
  { id: 3, kod: 'DOG-C09', birim: 'Ortak', tip: 'Doğalgaz', seriNo: 'SN-G-77221', sonOkuma: 120884, sonOkumaTarihi: '2025-04-28', durum: 'Kalibrasyon' },
  { id: 4, kod: 'EM-DEP1', birim: 'Depo', tip: 'Elektrik', seriNo: 'SN-E-33211', sonOkuma: 40211, sonOkumaTarihi: '2025-03-01', durum: 'Pasif' },
];

export default function EnerjiSayaclariPage() {
  return (
    <StandardModulePage
      title="Enerji Sayaçları"
      subtitle="Elektrik, su, gaz — seri numarası ve son endeks gri tonlarda."
      newButtonLabel="Sayaç tanımla"
      accentColor="#fcd34d"
      modalFieldPriority={['kod', 'birim', 'tip', 'sonOkuma', 'durum']}
      modalTitle="Sayaç kartı"
      searchPlaceholder="Kod, birim veya seri ara..."
      data={data}
      stats={[
        { label: 'Sayaç', value: data.length, icon: <Zap className="w-4 h-4" /> },
        {
          label: 'Aktif',
          value: data.filter((r) => r.durum === 'Aktif').length,
          icon: <Plug className="w-4 h-4" />,
          cardClass: 'bg-gradient-to-br from-amber-500/10 to-transparent border-amber-500/25',
        },
        {
          label: 'Kalibrasyon / pasif',
          value: data.filter((r) => r.durum !== 'Aktif').length,
          icon: <ThermometerSnowflake className="w-4 h-4" />,
        },
        {
          label: 'Enerji türü',
          value: new Set(data.map((r) => r.tip)).size,
          icon: <Power className="w-4 h-4" />,
        },
      ]}
      filters={[
        { id: 'tip', label: 'tip', options: ['Elektrik', 'Su', 'Doğalgaz'], match: (row, v) => row.tip === v },
        { id: 'durum', label: 'durum', options: ['Aktif', 'Kalibrasyon', 'Pasif'], match: (row, v) => row.durum === v },
      ]}
      columns={[
        { key: 'kod', title: 'Kod' },
        { key: 'birim', title: 'Bağlantı' },
        { key: 'tip', title: 'Enerji' },
        { key: 'seriNo', title: 'Seri', render: (row) => <code className="text-xs text-gray-500">{String(row.seriNo)}</code> },
        {
          key: 'sonOkuma',
          title: 'Son endeks',
          render: (row) => <span className="tabular-nums text-amber-200/90">{String(row.sonOkuma)}</span>,
        },
        { key: 'sonOkumaTarihi', title: 'Tarih' },
        { key: 'durum', title: 'Durum', render: (row) => durumBadge(String(row.durum)) },
      ]}
    />
  );
}
