import { BookMarked, ClipboardCheck, HelpCircle, TrendingUp } from 'lucide-react';
import { StandardModulePage } from '../_shared/StandardModulePage';
import { durumBadge } from '../_shared/durumBadge';

const data: Record<string, unknown>[] = [
  { id: 1, sayacKodu: 'EM-A101', okuma: 18432, tarih: '2025-05-01', okuyan: 'SayacApp', onceki: 18210, tuketim: 222, dogrulama: 'Onaylı' },
  { id: 2, sayacKodu: 'SU-B205', okuma: 942, tarih: '2025-05-01', okuyan: 'SayacApp', onceki: 921, tuketim: 21, dogrulama: 'Onaylı' },
  { id: 3, sayacKodu: 'EM-C312', okuma: 22109, tarih: '2025-05-01', okuyan: 'Manuel', onceki: 22109, tuketim: 0, dogrulama: 'İnceleme' },
];

export default function SayacOkumalariPage() {
  return (
    <StandardModulePage
      title="Sayaç Okumaları"
      subtitle="Tüketim farkı vurgulu; sıfır tüketim incelemeye düşüyor."
      newButtonLabel="Okuma gir"
      accentColor="#fde047"
      modalFieldPriority={['sayacKodu', 'tuketim', 'dogrulama', 'tarih']}
      modalTitle="Okuma satırı"
      fieldLabels={{ okuyan: 'Kaynak', sayacKodu: 'Sayaç kodu' }}
      searchPlaceholder="Sayaç kodu ara..."
      data={data}
      stats={[
        { label: 'Kayıt', value: data.length, icon: <BookMarked className="w-4 h-4" /> },
        {
          label: 'Onaylı',
          value: data.filter((r) => r.dogrulama === 'Onaylı').length,
          icon: <ClipboardCheck className="w-4 h-4" />,
          cardClass: 'bg-gradient-to-br from-emerald-500/10 to-transparent border-emerald-500/25',
        },
        {
          label: 'İncelemede',
          value: data.filter((r) => r.dogrulama === 'İnceleme').length,
          icon: <HelpCircle className="w-4 h-4" />,
          cardClass: 'bg-gradient-to-br from-amber-500/10 to-transparent border-amber-500/25',
        },
        {
          label: 'Toplam tüketim',
          value: data.reduce((a, r) => a + (r.tuketim as number), 0),
          icon: <TrendingUp className="w-4 h-4" />,
        },
      ]}
      filters={[{ id: 'dogrulama', label: 'doğrulama', options: ['Onaylı', 'İnceleme'], match: (row, v) => row.dogrulama === v }]}
      columns={[
        { key: 'tarih', title: 'Tarih' },
        { key: 'sayacKodu', title: 'Sayaç' },
        {
          key: 'okuma',
          title: 'Endeks',
          render: (row) => <span className="tabular-nums">{String(row.okuma)}</span>,
        },
        { key: 'onceki', title: 'Önceki', render: (row) => <span className="tabular-nums text-gray-500">{String(row.onceki)}</span> },
        {
          key: 'tuketim',
          title: 'Tüketim',
          render: (row) => <span className="tabular-nums text-amber-200/90">{String(row.tuketim)}</span>,
        },
        { key: 'okuyan', title: 'Kaynak' },
        { key: 'dogrulama', title: 'Durum', render: (row) => durumBadge(String(row.dogrulama)) },
      ]}
    />
  );
}
