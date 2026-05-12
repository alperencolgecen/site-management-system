import { StandardModulePage } from '../_shared/StandardModulePage';
import { durumBadge } from '../_shared/durumBadge';

const data: Record<string, unknown>[] = [
  { id: 1, personel: 'Murat Yıldız', tur: 'Yıllık izin', baslangic: '2025-06-01', bitis: '2025-06-10', gun: 10, vekil: 'Serkan Ak', durum: 'Onay bekliyor' },
  { id: 2, personel: 'Emre Koç', tur: 'Mazeret', baslangic: '2025-05-14', bitis: '2025-05-14', gun: 1, vekil: '—', durum: 'Onaylandı' },
  { id: 3, personel: 'Serkan Ak', tur: 'Sağlık', baslangic: '2025-04-02', bitis: '2025-04-05', gun: 4, vekil: 'Murat Yıldız', durum: 'Reddedildi' },
];

export default function IzinTalepleriPage() {
  return (
    <StandardModulePage
      title="İzin Talepleri"
      subtitle="Personel izin başvuruları ve onay akışı"
      newButtonLabel="Talep Oluştur"
      searchPlaceholder="Personel veya izin türü ara..."
      data={data}
      stats={[
        { label: 'Talep', value: data.length },
        { label: 'Bekleyen', value: data.filter((r) => r.durum === 'Onay bekliyor').length },
        { label: 'Onaylı', value: data.filter((r) => r.durum === 'Onaylandı').length },
        { label: 'Toplam gün', value: data.reduce((a, r) => a + (r.gun as number), 0) },
      ]}
      filters={[
        {
          id: 'tur',
          label: 'tür',
          options: ['Yıllık izin', 'Mazeret', 'Sağlık'],
          match: (row, v) => row.tur === v,
        },
        {
          id: 'durum',
          label: 'durum',
          options: ['Onay bekliyor', 'Onaylandı', 'Reddedildi'],
          match: (row, v) => row.durum === v,
        },
      ]}
      columns={[
        { key: 'personel', title: 'Personel' },
        { key: 'tur', title: 'İzin türü' },
        {
          key: 'donem',
          title: 'Dönem',
          render: (row) => `${row.baslangic} → ${row.bitis}`,
        },
        { key: 'gun', title: 'Gün' },
        { key: 'vekil', title: 'Vekil' },
        { key: 'durum', title: 'Durum', render: (row) => durumBadge(String(row.durum)) },
      ]}
    />
  );
}
