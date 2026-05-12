import { StandardModulePage } from '../_shared/StandardModulePage';
import { durumBadge } from '../_shared/durumBadge';

const data: Record<string, unknown>[] = [
  { id: 1, personel: 'Murat Yıldız', rota: 'Tur-1', baslangic: '2025-05-12 08:05', bitis: '2025-05-12 08:42', kontrolNokta: 12, olay: 'Yok', durum: 'Tamamlandı' },
  { id: 2, personel: 'Serkan Ak', rota: 'Tur-2', baslangic: '2025-05-11 23:10', bitis: '2025-05-11 23:48', kontrolNokta: 10, olay: 'Şüpheli paket (çözüldü)', durum: 'Uyarı' },
  { id: 3, personel: 'Emre Koç', rota: 'Tur-1', baslangic: '2025-05-11 16:02', bitis: '2025-05-11 16:39', kontrolNokta: 12, olay: 'Yok', durum: 'Tamamlandı' },
];

export default function DevriyeLoglariPage() {
  return (
    <StandardModulePage
      title="Devriye Logları"
      subtitle="QR / NFC kontrol noktası tur kayıtları"
      newButtonLabel="Rapor Al"
      searchPlaceholder="Personel veya rota ara..."
      data={data}
      stats={[
        { label: 'Tur', value: data.length },
        { label: 'Uyarılı', value: data.filter((r) => r.durum === 'Uyarı').length, cardClass: 'bg-gradient-to-br from-amber-600/15 border-amber-500/25' },
        { label: 'Tamamlanan', value: data.filter((r) => r.durum === 'Tamamlandı').length },
        { label: 'Ort. nokta', value: Math.round(data.reduce((a, r) => a + (r.kontrolNokta as number), 0) / data.length) },
      ]}
      filters={[
        {
          id: 'rota',
          label: 'rota',
          options: ['Tur-1', 'Tur-2'],
          match: (row, v) => row.rota === v,
        },
        {
          id: 'durum',
          label: 'durum',
          options: ['Tamamlandı', 'Uyarı'],
          match: (row, v) => row.durum === v,
        },
      ]}
      columns={[
        {
          key: 'zaman',
          title: 'Başlangıç — Bitiş',
          render: (row) => (
            <div className="text-sm">
              <div>{String(row.baslangic)}</div>
              <div className="text-gray-500">{String(row.bitis)}</div>
            </div>
          ),
        },
        { key: 'personel', title: 'Personel' },
        { key: 'rota', title: 'Rota' },
        { key: 'kontrolNokta', title: 'Nokta' },
        {
          key: 'olay',
          title: 'Olay',
          render: (row) => <span className="line-clamp-2 max-w-[200px]">{String(row.olay)}</span>,
        },
        { key: 'durum', title: 'Durum', render: (row) => durumBadge(String(row.durum)) },
      ]}
    />
  );
}
