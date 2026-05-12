import { Factory, Flame, Gauge, TriangleAlert } from 'lucide-react';
import { StandardModulePage } from '../_shared/StandardModulePage';
import { durumBadge } from '../_shared/durumBadge';

const data: Record<string, unknown>[] = [
  { id: 1, tarih: '2025-05-11 22:30', cihaz: 'JEN-01', calismaDk: 42, yakitLitre: 8.4, yukYuzde: 62, alarm: 'Yok', operator: 'Gece güvenlik', durum: 'Normal' },
  { id: 2, tarih: '2025-05-10 19:05', cihaz: 'JEN-01', calismaDk: 18, yakitLitre: 3.1, yukYuzde: 41, alarm: 'Yok', operator: 'Teknik', durum: 'Normal' },
  { id: 3, tarih: '2025-05-09 08:12', cihaz: 'JEN-01', calismaDk: 6, yakitLitre: 1.2, yukYuzde: 88, alarm: 'Yüksek sıcaklık', operator: 'Teknik', durum: 'Uyarı' },
];

export default function JeneratorLoglariPage() {
  const toplamDk = data.reduce((a, r) => a + (r.calismaDk as number), 0);
  const yakitTop = data.reduce((a, r) => a + (r.yakitLitre as number), 0);
  return (
    <StandardModulePage
      title="Jeneratör Logları"
      subtitle="Çalışma süresi ve yakıt tüketimi yan yana; alarm satırı sade uyarıyla."
      newButtonLabel="Manuel kayıt"
      accentColor="#fb923c"
      modalFieldPriority={['cihaz', 'tarih', 'alarm', 'durum', 'operator']}
      modalTitle="Çalışma kaydı"
      searchPlaceholder="Tarih veya operatör ara..."
      data={data}
      stats={[
        { label: 'Kayıt', value: data.length, icon: <Factory className="w-4 h-4" /> },
        { label: 'Toplam dk', value: toplamDk, icon: <Gauge className="w-4 h-4" /> },
        { label: 'Yakıt (L)', value: yakitTop.toFixed(1), icon: <Flame className="w-4 h-4" /> },
        {
          label: 'Alarm',
          value: data.filter((r) => r.alarm !== 'Yok').length,
          icon: <TriangleAlert className="w-4 h-4" />,
          cardClass: 'bg-gradient-to-br from-amber-500/15 to-transparent border-amber-500/25',
        },
      ]}
      filters={[{ id: 'durum', label: 'durum', options: ['Normal', 'Uyarı'], match: (row, v) => row.durum === v }]}
      columns={[
        { key: 'tarih', title: 'Zaman' },
        { key: 'cihaz', title: 'Cihaz' },
        {
          key: 'calismaDk',
          title: 'Süre',
          render: (row) => <span className="tabular-nums">{String(row.calismaDk)} dk</span>,
        },
        { key: 'yakitLitre', title: 'Yakıt', render: (row) => <span className="tabular-nums">{String(row.yakitLitre)} L</span> },
        { key: 'yukYuzde', title: 'Yük %' },
        { key: 'alarm', title: 'Alarm', render: (row) => (row.alarm !== 'Yok' ? <span className="text-amber-400 text-sm">{String(row.alarm)}</span> : <span className="text-gray-600 text-sm">—</span>) },
        { key: 'operator', title: 'Operatör' },
        { key: 'durum', title: 'Durum', render: (row) => durumBadge(String(row.durum)) },
      ]}
    />
  );
}
