import { LayoutGrid, ClipboardCheck, FileWarning, DoorOpen } from 'lucide-react';
import { StandardModulePage } from '../_shared/StandardModulePage';
import { durumBadge } from '../_shared/durumBadge';

const data: Record<string, unknown>[] = [
  { id: 1, blok: 'A Blok', kat: 'Zemin', daireSayisi: 4, tip: 'Konut', alanTipi: 'Standart', durum: 'Onaylı', revizyon: '2024-11' },
  { id: 2, blok: 'A Blok', kat: '1', daireSayisi: 4, tip: 'Konut', alanTipi: 'Standart', durum: 'Onaylı', revizyon: '2024-11' },
  { id: 3, blok: 'B Blok', kat: 'Bodrum', daireSayisi: 2, tip: 'Ticari', alanTipi: 'Depo', durum: 'Taslak', revizyon: '2025-01' },
  { id: 4, blok: 'C Blok', kat: '2', daireSayisi: 6, tip: 'Konut', alanTipi: 'Dubleks', durum: 'Onaylı', revizyon: '2025-02' },
  { id: 5, blok: 'D Blok', kat: '3', daireSayisi: 5, tip: 'Konut', alanTipi: 'Çatı Dubleks', durum: 'İnceleme', revizyon: '2025-03' },
];

export default function KatPlanlariPage() {
  return (
    <StandardModulePage
      title="Kat Planları"
      subtitle="Revizyon durumu ve ünite sayıları; onay bekleyenleri ayrı süzün."
      newButtonLabel="Plan yükle"
      accentColor="#a78bfa"
      modalFieldPriority={['blok', 'kat', 'daireSayisi', 'durum', 'revizyon']}
      modalTitle="Plan satırı"
      searchPlaceholder="Blok, kat veya tip ara..."
      data={data}
      stats={[
        { label: 'Kat satırı', value: data.length, icon: <LayoutGrid className="w-4 h-4" /> },
        {
          label: 'Onaylı',
          value: data.filter((r) => r.durum === 'Onaylı').length,
          icon: <ClipboardCheck className="w-4 h-4" />,
          cardClass: 'bg-gradient-to-br from-emerald-500/10 to-transparent border-emerald-500/25',
        },
        {
          label: 'Taslak / inceleme',
          value: data.filter((r) => r.durum !== 'Onaylı').length,
          icon: <FileWarning className="w-4 h-4" />,
          cardClass: 'bg-gradient-to-br from-amber-500/10 to-transparent border-amber-500/25',
        },
        {
          label: 'Ünite toplamı',
          value: data.reduce((a, r) => a + (r.daireSayisi as number), 0),
          icon: <DoorOpen className="w-4 h-4" />,
        },
      ]}
      filters={[
        {
          id: 'blok',
          label: 'blok',
          options: ['A Blok', 'B Blok', 'C Blok', 'D Blok'],
          match: (row, v) => row.blok === v,
        },
        {
          id: 'durum',
          label: 'durum',
          options: ['Onaylı', 'Taslak', 'İnceleme'],
          match: (row, v) => row.durum === v,
        },
      ]}
      columns={[
        { key: 'blok', title: 'Blok' },
        { key: 'kat', title: 'Kat' },
        { key: 'daireSayisi', title: 'Ünite' },
        { key: 'tip', title: 'Kullanım' },
        { key: 'alanTipi', title: 'Alan' },
        { key: 'revizyon', title: 'Revizyon' },
        { key: 'durum', title: 'Durum', render: (row) => durumBadge(String(row.durum)) },
      ]}
    />
  );
}
