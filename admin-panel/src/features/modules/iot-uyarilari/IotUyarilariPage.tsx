import { StandardModulePage } from '../_shared/StandardModulePage';
import { durumBadge } from '../_shared/durumBadge';

const data: Record<string, unknown>[] = [
  { id: 1, cihaz: 'IOT-TEMP-A1', seviye: 'Yüksek', mesaj: 'Eşik üstü sıcaklık', tarih: '2025-05-12 07:12', atanmis: 'Teknik', durum: 'Açık' },
  { id: 2, cihaz: 'IOT-HUM-HAV', seviye: 'Orta', mesaj: 'Nem sensör gecikmesi', tarih: '2025-05-11 04:12', atanmis: 'Havuz Ltd.', durum: 'İnceleniyor' },
  { id: 3, cihaz: 'IOT-LUX-GIR', seviye: 'Kritik', mesaj: 'Bağlantı kopması', tarih: '2025-05-01 11:21', atanmis: 'Teknik', durum: 'Çözüldü' },
];

export default function IotUyarilariPage() {
  return (
    <StandardModulePage
      title="IoT Uyarıları"
      subtitle="Eşik ve bağlantı alarm akışı"
      newButtonLabel="Kural Tanımla"
      searchPlaceholder="Cihaz veya mesaj ara..."
      data={data}
      stats={[
        { label: 'Uyarı', value: data.length },
        { label: 'Açık', value: data.filter((r) => r.durum === 'Açık').length, cardClass: 'bg-gradient-to-br from-red-600/15 border-red-500/25' },
        { label: 'İnceleniyor', value: data.filter((r) => r.durum === 'İnceleniyor').length },
        { label: 'Çözüldü', value: data.filter((r) => r.durum === 'Çözüldü').length },
      ]}
      filters={[
        {
          id: 'seviye',
          label: 'seviye',
          options: ['Yüksek', 'Orta', 'Kritik'],
          match: (row, v) => row.seviye === v,
        },
        {
          id: 'durum',
          label: 'durum',
          options: ['Açık', 'İnceleniyor', 'Çözüldü'],
          match: (row, v) => row.durum === v,
        },
      ]}
      columns={[
        { key: 'tarih', title: 'Zaman' },
        { key: 'cihaz', title: 'Cihaz' },
        { key: 'seviye', title: 'Seviye' },
        {
          key: 'mesaj',
          title: 'Mesaj',
          render: (row) => <span className="line-clamp-2 max-w-xs">{String(row.mesaj)}</span>,
        },
        { key: 'atanmis', title: 'Atanan' },
        { key: 'durum', title: 'Durum', render: (row) => durumBadge(String(row.durum)) },
      ]}
    />
  );
}
