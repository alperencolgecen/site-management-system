import { Receipt, BadgeCheck, Hourglass, Coins } from 'lucide-react';
import { StandardModulePage } from '../_shared/StandardModulePage';
import { durumBadge } from '../_shared/durumBadge';

const data: Record<string, unknown>[] = [
  { id: 1, tarih: '2025-05-01', kategori: 'Elektrik', aciklama: 'Ana pano dönem faturası', tutar: 18420, tedarikci: 'Enerji A.Ş.', durum: 'Onaylandı', butceKalemi: 'Ortak Gider' },
  { id: 2, tarih: '2025-05-02', kategori: 'Bakım', aciklama: 'Havuz kimyasalları', tutar: 3200, tedarikci: 'PoolServis', durum: 'Bekliyor', butceKalemi: 'Teknik' },
  { id: 3, tarih: '2025-05-03', kategori: 'Güvenlik', aciklama: 'Kamera bakım sözleşmesi', tutar: 9500, tedarikci: 'SecureCam', durum: 'Onaylandı', butceKalemi: 'Güvenlik' },
  { id: 4, tarih: '2025-05-04', kategori: 'Temizlik', aciklama: 'Mayıs dış cephe', tutar: 28000, tedarikci: 'Temizlik Pro', durum: 'Bekliyor', butceKalemi: 'Ortak Gider' },
  { id: 5, tarih: '2025-05-05', kategori: 'Asansör', aciklama: 'Yıllık periyodik kontrol', tutar: 14400, tedarikci: 'LiftCare', durum: 'Onaylandı', butceKalemi: 'Teknik' },
];

export default function GiderlerPage() {
  const toplam = data.reduce((a, r) => a + (r.tutar as number), 0);
  return (
    <StandardModulePage
      title="Giderler"
      subtitle="Onay akışı ve bütçe kalemiyle giderleri sınıflandırın; gereksiz teknik detay yok."
      newButtonLabel="Gider fişi"
      accentColor="#fb7185"
      modalFieldPriority={['aciklama', 'tutar', 'tedarikci', 'durum', 'tarih']}
      modalTitle="Gider detayı"
      searchPlaceholder="Kategori, tedarikçi veya açıklama ara..."
      data={data}
      stats={[
        { label: 'Satır', value: data.length, icon: <Receipt className="w-4 h-4" /> },
        {
          label: 'Onaylı',
          value: data.filter((r) => r.durum === 'Onaylandı').length,
          icon: <BadgeCheck className="w-4 h-4" />,
          cardClass: 'bg-gradient-to-br from-emerald-500/10 to-transparent border-emerald-500/25',
        },
        {
          label: 'Bekleyen',
          value: data.filter((r) => r.durum === 'Bekliyor').length,
          icon: <Hourglass className="w-4 h-4" />,
          cardClass: 'bg-gradient-to-br from-amber-500/10 to-transparent border-amber-500/25',
        },
        {
          label: 'Toplam tutar',
          value: `${(toplam / 1000).toFixed(1)}K ₺`,
          hint: 'Örnek veri',
          icon: <Coins className="w-4 h-4" />,
        },
      ]}
      filters={[
        {
          id: 'kat',
          label: 'kategori',
          options: ['Elektrik', 'Bakım', 'Güvenlik', 'Temizlik', 'Asansör'],
          match: (row, v) => row.kategori === v,
        },
        {
          id: 'durum',
          label: 'durum',
          options: ['Onaylandı', 'Bekliyor'],
          match: (row, v) => row.durum === v,
        },
      ]}
      columns={[
        { key: 'tarih', title: 'Tarih' },
        {
          key: 'kategori',
          title: 'Kategori',
          render: (row) => (
            <div>
              <div className="font-medium text-white">{String(row.kategori)}</div>
              <div className="text-xs text-gray-500 line-clamp-2 max-w-xs">{String(row.aciklama)}</div>
            </div>
          ),
        },
        { key: 'tedarikci', title: 'Tedarikçi' },
        {
          key: 'tutar',
          title: 'Tutar',
          render: (row) => <span className="text-rose-300/95 font-semibold tabular-nums">{Number(row.tutar).toLocaleString('tr-TR')} ₺</span>,
        },
        { key: 'butceKalemi', title: 'Bütçe' },
        { key: 'durum', title: 'Durum', render: (row) => durumBadge(String(row.durum)) },
      ]}
    />
  );
}
