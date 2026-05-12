import { StandardModulePage } from '../_shared/StandardModulePage';
import { durumBadge } from '../_shared/durumBadge';

const data: Record<string, unknown>[] = [
  { id: 1, cihazId: 'IOT-GATE-01', tur: 'Gateway', lokasyon: 'Teknik oda', firmware: '2.4.1', sonSinyal: '2025-05-12 09:00', durum: 'Çevrimiçi' },
  { id: 2, cihazId: 'IOT-TEMP-A1', tur: 'Sıcaklık', lokasyon: 'A blok çatı', firmware: '1.8.0', sonSinyal: '2025-05-12 08:59', durum: 'Çevrimiçi' },
  { id: 3, cihazId: 'IOT-HUM-HAV', tur: 'Nem', lokasyon: 'Havuz mühendisliği', firmware: '1.2.2', sonSinyal: '2025-05-11 04:12', durum: 'Uyarı' },
  { id: 4, cihazId: 'IOT-LUX-GIR', tur: 'Aydınlatma', lokasyon: 'Ana giriş', firmware: '1.0.9', sonSinyal: '2025-05-01 11:20', durum: 'Çevrimdışı' },
];

export default function IotCihazlariPage() {
  return (
    <StandardModulePage
      title="IoT Cihazları"
      subtitle="Sensör ve gateway envanteri"
      newButtonLabel="Cihaz Ekle"
      searchPlaceholder="Cihaz ID veya lokasyon ara..."
      data={data}
      stats={[
        { label: 'Cihaz', value: data.length },
        { label: 'Çevrimiçi', value: data.filter((r) => r.durum === 'Çevrimiçi').length },
        { label: 'Uyarı', value: data.filter((r) => r.durum === 'Uyarı').length, cardClass: 'bg-gradient-to-br from-amber-600/15 border-amber-500/25' },
        { label: 'Çevrimdışı', value: data.filter((r) => r.durum === 'Çevrimdışı').length },
      ]}
      filters={[
        {
          id: 'tur',
          label: 'tür',
          options: ['Gateway', 'Sıcaklık', 'Nem', 'Aydınlatma'],
          match: (row, v) => row.tur === v,
        },
        {
          id: 'durum',
          label: 'durum',
          options: ['Çevrimiçi', 'Uyarı', 'Çevrimdışı'],
          match: (row, v) => row.durum === v,
        },
      ]}
      columns={[
        { key: 'cihazId', title: 'Cihaz' },
        { key: 'tur', title: 'Tür' },
        { key: 'lokasyon', title: 'Lokasyon' },
        { key: 'firmware', title: 'Firmware' },
        { key: 'sonSinyal', title: 'Son sinyal' },
        { key: 'durum', title: 'Durum', render: (row) => durumBadge(String(row.durum)) },
      ]}
    />
  );
}
