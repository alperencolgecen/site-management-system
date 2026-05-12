import { Vote, Play, Archive, NotebookPen } from 'lucide-react';
import { StandardModulePage } from '../_shared/StandardModulePage';
import { durumBadge } from '../_shared/durumBadge';

const data: Record<string, unknown>[] = [
  { id: 1, baslik: 'Kapalı otopark ücreti', tip: 'Çoktan seçmeli', baslangic: '2025-05-01', bitis: '2025-05-14', katilimOrani: '%71', durum: 'Aktif' },
  { id: 2, baslik: 'Yönetici seçimi', tip: 'Tek aday', baslangic: '2025-04-01', bitis: '2025-04-07', katilimOrani: '%62', durum: 'Kapandı' },
  { id: 3, baslik: 'Tadilat projesi', tip: 'Evet / Hayır', baslangic: '2025-06-01', bitis: '2025-06-10', katilimOrani: '%0', durum: 'Taslak' },
];

export default function OylamalarPage() {
  return (
    <StandardModulePage
      title="Oylamalar"
      subtitle="Dijital oylama akışı; katılım yüzdesi ikincil bilgi olarak kaldı."
      newButtonLabel="Oylama başlat"
      accentColor="#e879f9"
      modalFieldPriority={['baslik', 'tip', 'durum', 'katilimOrani']}
      modalTitle="Oylama"
      searchPlaceholder="Başlık ara..."
      data={data}
      stats={[
        { label: 'Oylama', value: data.length, icon: <Vote className="w-4 h-4" /> },
        {
          label: 'Aktif',
          value: data.filter((r) => r.durum === 'Aktif').length,
          icon: <Play className="w-4 h-4" />,
          cardClass: 'bg-gradient-to-br from-fuchsia-500/10 to-transparent border-fuchsia-500/25',
        },
        {
          label: 'Kapalı',
          value: data.filter((r) => r.durum === 'Kapandı').length,
          icon: <Archive className="w-4 h-4" />,
        },
        {
          label: 'Taslak',
          value: data.filter((r) => r.durum === 'Taslak').length,
          icon: <NotebookPen className="w-4 h-4" />,
        },
      ]}
      filters={[{ id: 'durum', label: 'durum', options: ['Aktif', 'Kapandı', 'Taslak'], match: (row, v) => row.durum === v }]}
      columns={[
        { key: 'baslik', title: 'Başlık', render: (row) => <span className="font-medium text-white">{String(row.baslik)}</span> },
        { key: 'tip', title: 'Tip' },
        {
          key: 'donem',
          title: 'Dönem',
          render: (row) => (
            <div className="text-xs text-gray-400">
              {String(row.baslangic)} — {String(row.bitis)}
            </div>
          ),
        },
        { key: 'katilimOrani', title: 'Katılım' },
        { key: 'durum', title: 'Durum', render: (row) => durumBadge(String(row.durum)) },
      ]}
    />
  );
}
