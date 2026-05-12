import { StandardModulePage } from '../_shared/StandardModulePage';
import { durumBadge } from '../_shared/durumBadge';

const data: Record<string, unknown>[] = [
  { id: 1, konu: 'B blok sıva çatlakları', birim: 'B Blok cephe', oncelik: 'Yüksek', termin: '2025-06-01', sorumlu: 'Teknik', durum: 'Devam ediyor' },
  { id: 2, konu: 'Havuz filtresi kaçağı', birim: 'Havuz mekanik', oncelik: 'Kritik', termin: '2025-05-15', sorumlu: 'Havuz Ltd.', durum: 'Planlandı' },
  { id: 3, konu: 'Otopark LED arızası', birim: 'P2 kat', oncelik: 'Orta', termin: '2025-05-30', sorumlu: 'Elektrik', durum: 'Çözüldü' },
];

export default function EksikliklerPage() {
  return (
    <StandardModulePage
      title="Eksiklikler"
      subtitle="Tespit, termin ve sorumlu atamaları"
      newButtonLabel="Eksiklik Aç"
      searchPlaceholder="Konu veya birim ara..."
      data={data}
      stats={[
        { label: 'Kayıt', value: data.length },
        { label: 'Devam eden', value: data.filter((r) => r.durum === 'Devam ediyor').length },
        { label: 'Kritik öncelik', value: data.filter((r) => r.oncelik === 'Kritik').length, cardClass: 'bg-gradient-to-br from-red-600/15 border-red-500/25' },
        { label: 'Çözülen', value: data.filter((r) => r.durum === 'Çözüldü').length },
      ]}
      filters={[
        {
          id: 'oncelik',
          label: 'öncelik',
          options: ['Yüksek', 'Kritik', 'Orta'],
          match: (row, v) => row.oncelik === v,
        },
        {
          id: 'durum',
          label: 'durum',
          options: ['Devam ediyor', 'Planlandı', 'Çözüldü'],
          match: (row, v) => row.durum === v,
        },
      ]}
      columns={[
        { key: 'konu', title: 'Konu' },
        { key: 'birim', title: 'Lokasyon' },
        { key: 'oncelik', title: 'Öncelik' },
        { key: 'termin', title: 'Termin' },
        { key: 'sorumlu', title: 'Sorumlu' },
        { key: 'durum', title: 'Durum', render: (row) => durumBadge(String(row.durum)) },
      ]}
    />
  );
}
