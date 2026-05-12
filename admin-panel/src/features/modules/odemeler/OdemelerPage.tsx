import { Wallet, CheckCircle, Clock, Landmark } from 'lucide-react';
import { StandardModulePage } from '../_shared/StandardModulePage';
import { durumBadge } from '../_shared/durumBadge';

const data: Record<string, unknown>[] = [
  { id: 1, tarih: '2025-05-01', sakin: 'Ali Veli', birim: 'A-101', tutar: 5200, kanal: 'Kredi Kartı', tip: 'Aidat', durum: 'Onaylandı', referans: 'PMT-240501-001' },
  { id: 2, tarih: '2025-05-02', sakin: 'Fatma Yılmaz', birim: 'B-205', tutar: 4800, kanal: 'EFT', tip: 'Aidat', durum: 'Onaylandı', referans: 'PMT-240502-014' },
  { id: 3, tarih: '2025-05-03', sakin: 'Hasan Demir', birim: 'C-312', tutar: 890, kanal: 'Nakit', tip: 'Fatura', durum: 'Bekliyor', referans: 'PMT-240503-022' },
  { id: 4, tarih: '2025-05-04', sakin: 'Ayşe Kaya', birim: 'D-408', tutar: 12000, kanal: 'Havale', tip: 'Kapora', durum: 'Onaylandı', referans: 'PMT-240504-008' },
  { id: 5, tarih: '2025-05-05', sakin: 'Mehmet Öz', birim: 'E-115', tutar: 350, kanal: 'Sanal POS', tip: 'Demirbaş', durum: 'İptal', referans: 'PMT-240505-003' },
  { id: 6, tarih: '2025-05-06', sakin: 'Zeynep Şahin', birim: 'A-220', tutar: 2100, kanal: 'EFT', tip: 'Aidat', durum: 'Bekliyor', referans: 'PMT-240506-019' },
];

export default function OdemelerPage() {
  const toplam = data.reduce((a, r) => a + (r.tutar as number), 0);
  const onay = data.filter((r) => r.durum === 'Onaylandı').length;
  return (
    <StandardModulePage
      title="Ödemeler"
      subtitle="Tahsilat satırları: kanal, tutar ve durum net; detay için satıra tıklayın."
      newButtonLabel="Tahsilat kaydı"
      accentColor="#34d399"
      modalFieldPriority={['referans', 'sakin', 'tutar', 'durum', 'tarih']}
      modalTitle="Ödeme detayı"
      searchPlaceholder="Sakin, referans veya birim ara..."
      data={data}
      stats={[
        {
          label: 'Listelenen kayıt',
          value: data.length,
          hint: 'Filtreler listeyi daraltır',
          icon: <Wallet className="w-4 h-4" />,
        },
        {
          label: 'Onaylı',
          value: onay,
          cardClass: 'bg-gradient-to-br from-emerald-500/10 to-transparent border-emerald-500/25',
          icon: <CheckCircle className="w-4 h-4" />,
        },
        {
          label: 'Bekleyen',
          value: data.filter((r) => r.durum === 'Bekliyor').length,
          cardClass: 'bg-gradient-to-br from-amber-500/10 to-transparent border-amber-500/25',
          icon: <Clock className="w-4 h-4" />,
        },
        {
          label: 'Hacim göstergesi',
          value: `${(toplam / 1000).toFixed(1)}K ₺`,
          hint: 'Tüm satırlar',
          icon: <Landmark className="w-4 h-4" />,
        },
      ]}
      filters={[
        {
          id: 'durum',
          label: 'durum',
          allLabel: 'Tüm durumlar',
          options: ['Onaylandı', 'Bekliyor', 'İptal'],
          match: (row, v) => row.durum === v,
        },
        {
          id: 'tip',
          label: 'tip',
          allLabel: 'Tüm tipler',
          options: ['Aidat', 'Fatura', 'Kapora', 'Demirbaş'],
          match: (row, v) => row.tip === v,
        },
      ]}
      columns={[
        { key: 'tarih', title: 'Tarih' },
        {
          key: 'sakin',
          title: 'Sakin / birim',
          render: (row) => (
            <div>
              <div className="font-medium text-white">{String(row.sakin)}</div>
              <div className="text-xs text-gray-500">{String(row.birim)}</div>
            </div>
          ),
        },
        {
          key: 'tutar',
          title: 'Tutar',
          render: (row) => <span className="font-semibold text-emerald-400/95 tabular-nums">{Number(row.tutar).toLocaleString('tr-TR')} ₺</span>,
        },
        { key: 'kanal', title: 'Kanal' },
        { key: 'tip', title: 'Tip' },
        { key: 'durum', title: 'Durum', render: (row) => durumBadge(String(row.durum)) },
        { key: 'referans', title: 'Referans' },
      ]}
    />
  );
}
