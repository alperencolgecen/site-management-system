import { CalendarClock, CircleDot, CircleCheck, AlarmClock } from 'lucide-react';
import { StandardModulePage } from '../_shared/StandardModulePage';
import { durumBadge } from '../_shared/durumBadge';

const data: Record<string, unknown>[] = [
  { id: 1, baslik: 'Asansör aylık kontrol', varlik: 'Asansör #1-4', periyot: 'Aylık', sonrakiTarih: '2025-06-05', sorumlu: 'Teknik Servis', oncelik: 'Yüksek', durum: 'Planlı' },
  { id: 2, baslik: 'Yangın hidrant testi', varlik: 'Site geneli', periyot: '6 Ay', sonrakiTarih: '2025-07-12', sorumlu: 'Güvenlik', oncelik: 'Yüksek', durum: 'Planlı' },
  { id: 3, baslik: 'Havuz su analizi', varlik: 'Olimpik Havuz', periyot: 'Haftalık', sonrakiTarih: '2025-05-14', sorumlu: 'Havuz Ltd.', oncelik: 'Orta', durum: 'Tamamlandı' },
  { id: 4, baslik: 'Jeneratör yükleme testi', varlik: 'JEN-01', periyot: 'Aylık', sonrakiTarih: '2025-05-20', sorumlu: 'Teknik', oncelik: 'Yüksek', durum: 'Gecikmiş' },
  { id: 5, baslik: 'Peysaj budama', varlik: 'Park alanı', periyot: 'Sezonluk', sonrakiTarih: '2025-06-01', sorumlu: 'Yeşil Peyzaj', oncelik: 'Düşük', durum: 'Planlı' },
];

export default function BakimPlanlariPage() {
  return (
    <StandardModulePage
      title="Bakım Planları"
      subtitle="Önceliğe göre sıralanmış görevler; gecikenleri hemen yakalayın."
      newButtonLabel="Plan oluştur"
      accentColor="#818cf8"
      modalFieldPriority={['baslik', 'sonrakiTarih', 'durum', 'sorumlu', 'oncelik']}
      modalTitle="Bakım planı"
      searchPlaceholder="Başlık veya varlık ara..."
      data={data}
      stats={[
        { label: 'Plan', value: data.length, icon: <CalendarClock className="w-4 h-4" /> },
        {
          label: 'Planlı',
          value: data.filter((r) => r.durum === 'Planlı').length,
          icon: <CircleDot className="w-4 h-4" />,
          cardClass: 'bg-gradient-to-br from-indigo-500/10 to-transparent border-indigo-500/25',
        },
        {
          label: 'Tamamlandı',
          value: data.filter((r) => r.durum === 'Tamamlandı').length,
          icon: <CircleCheck className="w-4 h-4" />,
          cardClass: 'bg-gradient-to-br from-emerald-500/10 to-transparent border-emerald-500/25',
        },
        {
          label: 'Gecikmiş',
          value: data.filter((r) => r.durum === 'Gecikmiş').length,
          icon: <AlarmClock className="w-4 h-4" />,
          cardClass: 'bg-gradient-to-br from-red-500/10 to-transparent border-red-500/25',
        },
      ]}
      filters={[
        { id: 'durum', label: 'durum', options: ['Planlı', 'Tamamlandı', 'Gecikmiş'], match: (row, v) => row.durum === v },
        { id: 'oncelik', label: 'öncelik', options: ['Yüksek', 'Orta', 'Düşük'], match: (row, v) => row.oncelik === v },
      ]}
      columns={[
        { key: 'baslik', title: 'Plan', render: (row) => <span className="font-medium text-white">{String(row.baslik)}</span> },
        { key: 'varlik', title: 'Varlık', render: (row) => <span className="text-sm text-gray-400">{String(row.varlik)}</span> },
        { key: 'periyot', title: 'Periyot' },
        { key: 'sonrakiTarih', title: 'Sonraki' },
        { key: 'sorumlu', title: 'Sorumlu' },
        { key: 'oncelik', title: 'Öncelik' },
        { key: 'durum', title: 'Durum', render: (row) => durumBadge(String(row.durum)) },
      ]}
    />
  );
}
