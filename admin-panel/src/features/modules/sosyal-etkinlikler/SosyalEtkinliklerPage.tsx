import { Sparkles, Ticket, CircleDot, PartyPopper } from 'lucide-react';
import { StandardModulePage } from '../_shared/StandardModulePage';
import { durumBadge } from '../_shared/durumBadge';

const data: Record<string, unknown>[] = [
  { id: 1, etkinlik: 'Komşuluk kahvaltısı', tarih: '2025-05-18 10:00', yer: 'Sosyal tesis', kontenjan: 80, katilan: 54, ucret: 'Ücretsiz', durum: 'Yayında' },
  { id: 2, etkinlik: 'Tenis turnuvası', tarih: '2025-06-02 09:00', yer: 'Kort 1-2', kontenjan: 32, katilan: 28, ucret: '200 ₺', durum: 'Kayıt açık' },
  { id: 3, etkinlik: 'Sinema gecesi', tarih: '2025-04-12 20:00', yer: 'Konferans salonu', kontenjan: 60, katilan: 60, ucret: 'Ücretsiz', durum: 'Tamamlandı' },
];

export default function SosyalEtkinliklerPage() {
  return (
    <StandardModulePage
      title="Sosyal Etkinlikler"
      subtitle="Kontenjan doluluk oranı yazı olarak; grafik karmaşası yok."
      newButtonLabel="Etkinlik oluştur"
      accentColor="#f472b6"
      modalFieldPriority={['etkinlik', 'tarih', 'yer', 'durum', 'ucret']}
      modalTitle="Etkinlik"
      searchPlaceholder="Etkinlik veya yer ara..."
      data={data}
      stats={[
        { label: 'Etkinlik', value: data.length, icon: <Sparkles className="w-4 h-4" /> },
        {
          label: 'Yayında',
          value: data.filter((r) => r.durum === 'Yayında').length,
          icon: <CircleDot className="w-4 h-4" />,
        },
        {
          label: 'Kayıt açık',
          value: data.filter((r) => r.durum === 'Kayıt açık').length,
          icon: <Ticket className="w-4 h-4" />,
          cardClass: 'bg-gradient-to-br from-pink-500/10 to-transparent border-pink-500/25',
        },
        {
          label: 'Katılımcı',
          value: data.reduce((a, r) => a + (r.katilan as number), 0),
          icon: <PartyPopper className="w-4 h-4" />,
        },
      ]}
      filters={[{ id: 'durum', label: 'durum', options: ['Yayında', 'Kayıt açık', 'Tamamlandı'], match: (row, v) => row.durum === v }]}
      columns={[
        { key: 'etkinlik', title: 'Etkinlik', render: (row) => <span className="font-medium text-white">{String(row.etkinlik)}</span> },
        { key: 'tarih', title: 'Tarih' },
        { key: 'yer', title: 'Yer', render: (row) => <span className="text-sm text-gray-400">{String(row.yer)}</span> },
        {
          key: 'doluluk',
          title: 'Kontenjan',
          render: (row) => (
            <span className="tabular-nums text-sm">
              <span className="text-pink-300">{String(row.katilan)}</span>
              <span className="text-gray-600">/{String(row.kontenjan)}</span>
            </span>
          ),
        },
        { key: 'ucret', title: 'Ücret' },
        { key: 'durum', title: 'Durum', render: (row) => durumBadge(String(row.durum)) },
      ]}
    />
  );
}
