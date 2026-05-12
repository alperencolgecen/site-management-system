import { UsersRound, Calendar, CheckCircle, UserPlus } from 'lucide-react';
import { StandardModulePage } from '../_shared/StandardModulePage';
import { durumBadge } from '../_shared/durumBadge';

const data: Record<string, unknown>[] = [
  { id: 1, konu: '2025 yılı bütçe oturumu', tarih: '2025-06-14 18:00', yer: 'Site sosyal tesis', katilimHedefi: 120, kayitliKatilim: 78, durum: 'Planlı' },
  { id: 2, konu: 'Kapıcı sözleşmesi uzatma', tarih: '2025-04-02 19:00', yer: 'Çevrim içi', katilimHedefi: 200, kayitliKatilim: 164, durum: 'Tamamlandı' },
  { id: 3, konu: 'Asansör yenileme ihalesi', tarih: '2025-03-10 18:30', yer: 'Konferans salonu', katilimHedefi: 90, kayitliKatilim: 82, durum: 'Tamamlandı' },
];

export default function GenelToplantilarPage() {
  return (
    <StandardModulePage
      title="Genel Toplantılar"
      subtitle="Katılım hedefi / kayıtlı oranı aynı kartta düşünülsün diye yan yana."
      newButtonLabel="Toplantı planla"
      accentColor="#14b8a6"
      modalFieldPriority={['konu', 'tarih', 'yer', 'durum']}
      modalTitle="GK toplantısı"
      searchPlaceholder="Konu veya yer ara..."
      data={data}
      stats={[
        { label: 'Kayıt', value: data.length, icon: <UsersRound className="w-4 h-4" /> },
        {
          label: 'Planlı',
          value: data.filter((r) => r.durum === 'Planlı').length,
          icon: <Calendar className="w-4 h-4" />,
          cardClass: 'bg-gradient-to-br from-teal-500/10 to-transparent border-teal-500/25',
        },
        {
          label: 'Tamamlanan',
          value: data.filter((r) => r.durum === 'Tamamlandı').length,
          icon: <CheckCircle className="w-4 h-4" />,
          cardClass: 'bg-gradient-to-br from-emerald-500/10 to-transparent border-emerald-500/25',
        },
        {
          label: 'Kayıtlı katılım',
          value: data.reduce((a, r) => a + (r.kayitliKatilim as number), 0),
          icon: <UserPlus className="w-4 h-4" />,
        },
      ]}
      filters={[{ id: 'durum', label: 'durum', options: ['Planlı', 'Tamamlandı'], match: (row, v) => row.durum === v }]}
      columns={[
        {
          key: 'konu',
          title: 'Konu',
          render: (row) => <span className="font-medium text-white">{String(row.konu)}</span>,
        },
        { key: 'tarih', title: 'Tarih / saat' },
        { key: 'yer', title: 'Yer', render: (row) => <span className="text-sm text-gray-400">{String(row.yer)}</span> },
        {
          key: 'hedef',
          title: 'Kayıt',
          render: (row) => (
            <span className="tabular-nums text-sm">
              <span className="text-teal-300">{String(row.kayitliKatilim)}</span>
              <span className="text-gray-500"> / {String(row.katilimHedefi)}</span>
            </span>
          ),
        },
        { key: 'durum', title: 'Durum', render: (row) => durumBadge(String(row.durum)) },
      ]}
    />
  );
}
