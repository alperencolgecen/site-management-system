import { ClipboardList, Radio, PartyPopper, FileQuestion } from 'lucide-react';
import { StandardModulePage } from '../_shared/StandardModulePage';
import { durumBadge } from '../_shared/durumBadge';

const data: Record<string, unknown>[] = [
  { id: 1, baslik: 'Site memnuniyeti 2025', site: 'Güneş Sitesi', soruSayisi: 12, katilim: 186, baslangic: '2025-05-01', bitis: '2025-05-15', durum: 'Yayında' },
  { id: 2, baslik: 'Tesis kullanım anketi', site: 'Deniz Sitesi', soruSayisi: 8, katilim: 54, baslangic: '2025-04-10', bitis: '2025-04-25', durum: 'Kapandı' },
  { id: 3, baslik: 'Alt yapı iyileştirme', site: 'Orman Sitesi', soruSayisi: 15, katilim: 0, baslangic: '2025-06-01', bitis: '2025-06-20', durum: 'Taslak' },
];

export default function AnketlerPage() {
  return (
    <StandardModulePage
      title="Anketler"
      subtitle="Katılım ve tarih aralığı birlikte; taslaklar düşük kontrastlı."
      newButtonLabel="Anket oluştur"
      accentColor="#c084fc"
      modalFieldPriority={['baslik', 'site', 'durum', 'katilim']}
      modalTitle="Anket özeti"
      searchPlaceholder="Başlık veya site ara..."
      data={data}
      stats={[
        { label: 'Anket', value: data.length, icon: <ClipboardList className="w-4 h-4" /> },
        {
          label: 'Yayında',
          value: data.filter((r) => r.durum === 'Yayında').length,
          icon: <Radio className="w-4 h-4" />,
          cardClass: 'bg-gradient-to-br from-violet-500/10 to-transparent border-violet-500/25',
        },
        {
          label: 'Katılım',
          value: data.reduce((a, r) => a + (r.katilim as number), 0),
          icon: <PartyPopper className="w-4 h-4" />,
        },
        {
          label: 'Taslak',
          value: data.filter((r) => r.durum === 'Taslak').length,
          icon: <FileQuestion className="w-4 h-4" />,
        },
      ]}
      filters={[{ id: 'durum', label: 'durum', options: ['Yayında', 'Kapandı', 'Taslak'], match: (row, v) => row.durum === v }]}
      columns={[
        { key: 'baslik', title: 'Başlık', render: (row) => <span className="font-medium text-white">{String(row.baslik)}</span> },
        { key: 'site', title: 'Site' },
        { key: 'soruSayisi', title: 'Soru', render: (row) => <span className="tabular-nums">{String(row.soruSayisi)}</span> },
        { key: 'katilim', title: 'Katılım', render: (row) => <span className="text-emerald-300/90">{String(row.katilim)}</span> },
        {
          key: 'donem',
          title: 'Dönem',
          render: (row) => (
            <div className="text-xs text-gray-400">
              {String(row.baslangic)} → {String(row.bitis)}
            </div>
          ),
        },
        { key: 'durum', title: 'Durum', render: (row) => durumBadge(String(row.durum)) },
      ]}
    />
  );
}
