import { Scale, FileCheck, Edit3, Archive } from 'lucide-react';
import { StandardModulePage } from '../_shared/StandardModulePage';
import { durumBadge } from '../_shared/durumBadge';

const data: Record<string, unknown>[] = [
  { id: 1, ad: 'KVKK Aydınlatma Metni', versiyon: 'v2.4', yayinTarihi: '2025-01-15', gecerlilik: '2025-12-31', kapsam: 'Portal', durum: 'Yürürlükte' },
  { id: 2, ad: 'Çerez Politikası', versiyon: 'v1.1', yayinTarihi: '2024-09-01', gecerlilik: '2025-08-31', kapsam: 'Web', durum: 'Yürürlükte' },
  { id: 3, ad: 'Veri Saklama Süreleri', versiyon: 'v3.0', yayinTarihi: '2025-03-01', gecerlilik: '2026-02-28', kapsam: 'Tüm sistem', durum: 'Taslak' },
  { id: 4, ad: 'İşlem Günlükleri', versiyon: 'v1.0', yayinTarihi: '2024-06-01', gecerlilik: '2025-05-31', kapsam: 'Denetim', durum: 'Arşiv' },
];

export default function VeriPolitikalariPage() {
  return (
    <StandardModulePage
      title="Veri Politikaları"
      subtitle="Sürüm ve geçerlilik tarihleri net; taslaklar sakin bir vurguyla ayrılıyor."
      newButtonLabel="Yeni sürüm"
      accentColor="#64748b"
      modalFieldPriority={['ad', 'versiyon', 'durum', 'kapsam']}
      modalTitle="Politika"
      searchPlaceholder="Politika adı ara..."
      data={data}
      stats={[
        { label: 'Politika', value: data.length, icon: <Scale className="w-4 h-4" /> },
        {
          label: 'Yürürlükte',
          value: data.filter((r) => r.durum === 'Yürürlükte').length,
          icon: <FileCheck className="w-4 h-4" />,
          cardClass: 'bg-gradient-to-br from-emerald-500/10 to-transparent border-emerald-500/25',
        },
        {
          label: 'Taslak',
          value: data.filter((r) => r.durum === 'Taslak').length,
          icon: <Edit3 className="w-4 h-4" />,
          cardClass: 'bg-gradient-to-br from-amber-500/10 to-transparent border-amber-500/25',
        },
        { label: 'Arşiv', value: data.filter((r) => r.durum === 'Arşiv').length, icon: <Archive className="w-4 h-4" /> },
      ]}
      filters={[{ id: 'durum', label: 'durum', options: ['Yürürlükte', 'Taslak', 'Arşiv'], match: (row, v) => row.durum === v }]}
      columns={[
        { key: 'ad', title: 'Belge', render: (row) => <span className="font-medium text-white">{String(row.ad)}</span> },
        { key: 'versiyon', title: 'Sürüm' },
        {
          key: 'yayinTarihi',
          title: 'Yayın',
          render: (row) => (
            <div className="text-sm">
              <div>{String(row.yayinTarihi)}</div>
              <div className="text-xs text-gray-500">{String(row.gecerlilik)}</div>
            </div>
          ),
        },
        { key: 'kapsam', title: 'Kapsam', render: (row) => <span className="text-gray-400 text-sm">{String(row.kapsam)}</span> },
        { key: 'durum', title: 'Durum', render: (row) => durumBadge(String(row.durum)) },
      ]}
    />
  );
}
