import { StandardModulePage } from '../_shared/StandardModulePage';
import { durumBadge } from '../_shared/durumBadge';

const data: Record<string, unknown>[] = [
  { id: 1, personel: 'Murat Yıldız', tarih: '2025-05-12', baslangic: '08:00', bitis: '16:00', bolge: 'Ana giriş + A blok', durum: 'Devam ediyor' },
  { id: 2, personel: 'Serkan Ak', tarih: '2025-05-11', baslangic: '16:00', bitis: '00:00', bolge: 'Devriye turu', durum: 'Tamamlandı' },
  { id: 3, personel: 'Emre Koç', tarih: '2025-05-11', baslangic: '00:00', bitis: '08:00', bolge: 'Kamera izleme', durum: 'Tamamlandı' },
];

export default function VardiyalarPage() {
  return (
    <StandardModulePage
      title="Vardiyalar"
      subtitle="Güvenlik ve resepsiyon vardiya planı"
      newButtonLabel="Vardiya Ata"
      searchPlaceholder="Personel veya bölge ara..."
      data={data}
      stats={[
        { label: 'Kayıt', value: data.length },
        { label: 'Aktif', value: data.filter((r) => r.durum === 'Devam ediyor').length },
        { label: 'Tamamlanan', value: data.filter((r) => r.durum === 'Tamamlandı').length },
        { label: 'Personel', value: new Set(data.map((r) => r.personel)).size },
      ]}
      filters={[
        {
          id: 'durum',
          label: 'durum',
          options: ['Devam ediyor', 'Tamamlandı'],
          match: (row, v) => row.durum === v,
        },
      ]}
      columns={[
        { key: 'tarih', title: 'Tarih' },
        { key: 'personel', title: 'Personel' },
        {
          key: 'saat',
          title: 'Saat',
          render: (row) => `${row.baslangic} – ${row.bitis}`,
        },
        { key: 'bolge', title: 'Bölge' },
        { key: 'durum', title: 'Durum', render: (row) => durumBadge(String(row.durum)) },
      ]}
    />
  );
}
