import { Truck, BadgeCheck, Search, PauseCircle } from 'lucide-react';
import { StandardModulePage } from '../_shared/StandardModulePage';
import { durumBadge } from '../_shared/durumBadge';

const data: Record<string, unknown>[] = [
  { id: 1, unvan: 'Asansör A.Ş.', vergiNo: '6120448891', kategori: 'Bakım', iletisim: '0212 444 0101', durum: 'Onaylı', sonSozlesme: '2025-12-31' },
  { id: 2, unvan: 'Temizlik Pro Ltd.', vergiNo: '7341120093', kategori: 'Hizmet', iletisim: '0232 333 7766', durum: 'Onaylı', sonSozlesme: '2025-06-30' },
  { id: 3, unvan: 'Elektrik Tedarik', vergiNo: '8890134412', kategori: 'Enerji', iletisim: '0312 222 5544', durum: 'İnceleme', sonSozlesme: '—' },
  { id: 4, unvan: 'Güvenlik A.Ş.', vergiNo: '3321098877', kategori: 'Güvenlik', iletisim: '0216 999 1122', durum: 'Askıya alındı', sonSozlesme: '2024-08-01' },
];

export default function TedarikcilerPage() {
  return (
    <StandardModulePage
      title="Tedarikçiler"
      subtitle="Onaylı kartlar ile incelemedekiler görsel olarak ayrılıyor."
      newButtonLabel="Tedarikçi ekle"
      accentColor="#eab308"
      modalFieldPriority={['unvan', 'kategori', 'durum', 'vergiNo']}
      modalTitle="Kartvizit"
      fieldLabels={{ unvan: 'Ünvan' }}
      searchPlaceholder="Ünvan, vergi no veya kategori ara..."
      data={data}
      stats={[
        { label: 'Kayıt', value: data.length, icon: <Truck className="w-4 h-4" /> },
        {
          label: 'Onaylı',
          value: data.filter((r) => r.durum === 'Onaylı').length,
          icon: <BadgeCheck className="w-4 h-4" />,
          cardClass: 'bg-gradient-to-br from-emerald-500/10 to-transparent border-emerald-500/25',
        },
        {
          label: 'İncelemede',
          value: data.filter((r) => r.durum === 'İnceleme').length,
          icon: <Search className="w-4 h-4" />,
          cardClass: 'bg-gradient-to-br from-amber-500/10 to-transparent border-amber-500/25',
        },
        {
          label: 'Askıda',
          value: data.filter((r) => r.durum === 'Askıya alındı').length,
          icon: <PauseCircle className="w-4 h-4" />,
        },
      ]}
      filters={[
        { id: 'kat', label: 'kategori', options: ['Bakım', 'Hizmet', 'Enerji', 'Güvenlik'], match: (row, v) => row.kategori === v },
        { id: 'durum', label: 'durum', options: ['Onaylı', 'İnceleme', 'Askıya alındı'], match: (row, v) => row.durum === v },
      ]}
      columns={[
        { key: 'unvan', title: 'Ünvan', render: (row) => <span className="font-medium text-white">{String(row.unvan)}</span> },
        { key: 'vergiNo', title: 'Vergi no', render: (row) => <code className="text-xs text-gray-400">{String(row.vergiNo)}</code> },
        { key: 'kategori', title: 'Sınıf' },
        { key: 'iletisim', title: 'İletişim' },
        { key: 'sonSozlesme', title: 'Sözleşme bitişi' },
        { key: 'durum', title: 'Durum', render: (row) => durumBadge(String(row.durum)) },
      ]}
    />
  );
}
