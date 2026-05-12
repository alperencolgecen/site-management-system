import { ListOrdered, Type, ToggleRight, Shuffle } from 'lucide-react';
import { StandardModulePage } from '../_shared/StandardModulePage';
import { durumBadge } from '../_shared/durumBadge';

const data: Record<string, unknown>[] = [
  { id: 1, anket: 'Site memnuniyeti 2025', soruMetni: 'Genel memnuniyet düzeyiniz?', tip: 'Likert', zorunlu: true, sira: 1, durum: 'Yayında' },
  { id: 2, anket: 'Site memnuniyeti 2025', soruMetni: 'Önerileriniz', tip: 'Metin', zorunlu: false, sira: 2, durum: 'Yayında' },
  { id: 3, anket: 'Tesis kullanım anketi', soruMetni: 'Hangi tesisi daha sık kullanıyorsunuz?', tip: 'Çoktan seçmeli', zorunlu: true, sira: 1, durum: 'Kapandı' },
  { id: 4, anket: 'Alt yapı iyileştirme', soruMetni: 'Öncelikli yatırım alanı', tip: 'Çoktan seçmeli', zorunlu: true, sira: 1, durum: 'Taslak' },
];

export default function AnketSorulariPage() {
  return (
    <StandardModulePage
      title="Anket Soruları"
      subtitle="Tip ve zorunluluk rozetleri; soru gövdesi iki satırla sınırlı."
      newButtonLabel="Soru ekle"
      accentColor="#a855f7"
      modalFieldPriority={['soruMetni', 'tip', 'anket', 'durum']}
      modalTitle="Soru"
      searchPlaceholder="Anket veya soru ara..."
      data={data}
      stats={[
        { label: 'Soru', value: data.length, icon: <ListOrdered className="w-4 h-4" /> },
        {
          label: 'Zorunlu',
          value: data.filter((r) => r.zorunlu).length,
          icon: <ToggleRight className="w-4 h-4" />,
        },
        {
          label: 'Tip çeşidi',
          value: new Set(data.map((r) => r.tip)).size,
          icon: <Shuffle className="w-4 h-4" />,
        },
        {
          label: 'Taslak soru',
          value: data.filter((r) => r.durum === 'Taslak').length,
          icon: <Type className="w-4 h-4" />,
          cardClass: 'bg-gradient-to-br from-slate-500/10 to-transparent border-slate-500/25',
        },
      ]}
      filters={[
        { id: 'tip', label: 'tip', options: ['Likert', 'Metin', 'Çoktan seçmeli'], match: (row, v) => row.tip === v },
        { id: 'durum', label: 'durum', options: ['Yayında', 'Kapandı', 'Taslak'], match: (row, v) => row.durum === v },
      ]}
      columns={[
        { key: 'anket', title: 'Anket' },
        {
          key: 'soruMetni',
          title: 'Soru',
          render: (row) => <span className="line-clamp-2 max-w-sm text-sm text-gray-200">{String(row.soruMetni)}</span>,
        },
        { key: 'tip', title: 'Tip' },
        {
          key: 'zorunlu',
          title: 'Zorunlu',
          render: (row) => (row.zorunlu ? <span className="text-amber-300/90 text-sm">Evet</span> : <span className="text-gray-500 text-sm">Hayır</span>),
        },
        { key: 'sira', title: 'Sıra' },
        { key: 'durum', title: 'Durum', render: (row) => durumBadge(String(row.durum)) },
      ]}
    />
  );
}
