import { Gavel, Building2, Briefcase, FolderOpen } from 'lucide-react';
import { StandardModulePage } from '../_shared/StandardModulePage';
import { durumBadge } from '../_shared/durumBadge';

const data: Record<string, unknown>[] = [
  { id: 1, ad: 'Mehmet Hukuk', baro: 'İstanbul', uzmanlik: 'İcra / Tahsilat', telefon: '0212 555 0101', aktifDosya: 12, durum: 'Aktif' },
  { id: 2, ad: 'Ayşe & Ortakları', baro: 'Ankara', uzmanlik: 'Kira uyuşmazlığı', telefon: '0312 444 9090', aktifDosya: 5, durum: 'Aktif' },
  { id: 3, ad: 'Demir Hukuk Bürosu', baro: 'İzmir', uzmanlik: 'Tüketici', telefon: '0232 333 1212', aktifDosya: 0, durum: 'Pasif' },
  { id: 4, ad: 'Legal Partners', baro: 'İstanbul', uzmanlik: 'Şirketler hukuku', telefon: '0216 222 7788', aktifDosya: 3, durum: 'Aktif' },
];

export default function AvukatlarPage() {
  return (
    <StandardModulePage
      title="Avukatlar & Bürolar"
      subtitle="Panelde tanımlı hukuk iş ortakları; aktif dosya sayısı hızlı Özet."
      newButtonLabel="Büro ekle"
      accentColor="#64748b"
      modalFieldPriority={['ad', 'uzmanlik', 'baro', 'telefon', 'durum']}
      modalTitle="Hukuk kaydı"
      searchPlaceholder="İsim, baro veya uzmanlık ara..."
      data={data}
      stats={[
        { label: 'Kayıt', value: data.length, icon: <Gavel className="w-4 h-4" /> },
        {
          label: 'Aktif ilişki',
          value: data.filter((r) => r.durum === 'Aktif').length,
          icon: <Building2 className="w-4 h-4" />,
          cardClass: 'bg-gradient-to-br from-emerald-500/10 to-transparent border-emerald-500/25',
        },
        {
          label: 'Açık dosya',
          value: data.reduce((a, r) => a + (r.aktifDosya as number), 0),
          icon: <FolderOpen className="w-4 h-4" />,
        },
        {
          label: 'Baro çeşidi',
          value: new Set(data.map((r) => r.baro)).size,
          icon: <Briefcase className="w-4 h-4" />,
        },
      ]}
      filters={[
        { id: 'baro', label: 'baro', options: ['İstanbul', 'Ankara', 'İzmir'], match: (row, v) => row.baro === v },
        { id: 'durum', label: 'durum', options: ['Aktif', 'Pasif'], match: (row, v) => row.durum === v },
      ]}
      columns={[
        { key: 'ad', title: 'Büro', render: (row) => <span className="font-medium text-white">{String(row.ad)}</span> },
        { key: 'baro', title: 'Baro' },
        {
          key: 'uzmanlik',
          title: 'Uzmanlık',
          render: (row) => <span className="text-sm text-gray-400">{String(row.uzmanlik)}</span>,
        },
        { key: 'telefon', title: 'İletişim' },
        {
          key: 'aktifDosya',
          title: 'Dosya',
          render: (row) => <span className="tabular-nums text-indigo-300">{String(row.aktifDosya)}</span>,
        },
        { key: 'durum', title: 'Durum', render: (row) => durumBadge(String(row.durum)) },
      ]}
    />
  );
}
