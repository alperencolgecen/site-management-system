import { Settings2, ToggleLeft, SlidersHorizontal, BadgeAlert } from 'lucide-react';
import { StandardModulePage } from '../_shared/StandardModulePage';
import { Badge } from '@/components/ui/Badge';

const data: Record<string, unknown>[] = [
  { id: 1, anahtar: 'SITE_ADI', deger: 'Güneş Sitesi', kategori: 'Genel', kritik: false, sonDegisiklik: '2025-01-02', aciklama: 'Portal başlığı' },
  { id: 2, anahtar: 'AIDAT_ODEME_GUNU', deger: '5', kategori: 'Finans', kritik: true, sonDegisiklik: '2024-12-10', aciklama: 'Hatırlatma günü' },
  { id: 3, anahtar: 'GECIKME_ORANI', deger: '2.5', kategori: 'Finans', kritik: true, sonDegisiklik: '2024-12-10', aciklama: 'Aylık gecikme %' },
  { id: 4, anahtar: 'SMTP_HOST', deger: 'smtp.site.com', kategori: 'İletişim', kritik: false, sonDegisiklik: '2025-03-01', aciklama: 'Posta sunucusu' },
  { id: 5, anahtar: 'SESSION_TIMEOUT_DK', deger: '30', kategori: 'Güvenlik', kritik: true, sonDegisiklik: '2025-04-18', aciklama: 'Oturum zaman aşımı' },
];

export default function SistemAyarlariPage() {
  return (
    <StandardModulePage
      title="Sistem Ayarları"
      subtitle="Kritik parametreleri öne çıkardık; değerler kart üzerinden okunur."
      newButtonLabel="Yeni parametre"
      accentColor="#94a3b8"
      modalFieldPriority={['anahtar', 'deger', 'kategori', 'kritik', 'aciklama']}
      modalTitle="Parametre"
      fieldLabels={{ kritik: 'Kritik mi', sonDegisiklik: 'Son değişiklik' }}
      searchPlaceholder="Anahtar veya kategori ara..."
      data={data}
      stats={[
        { label: 'Parametre', value: data.length, icon: <Settings2 className="w-4 h-4" /> },
        {
          label: 'Kritik',
          value: data.filter((r) => r.kritik).length,
          icon: <BadgeAlert className="w-4 h-4" />,
          cardClass: 'bg-gradient-to-br from-rose-500/10 to-transparent border-rose-500/25',
        },
        { label: 'Finans', value: data.filter((r) => r.kategori === 'Finans').length, icon: <SlidersHorizontal className="w-4 h-4" /> },
        {
          label: 'Güvenlik',
          value: data.filter((r) => r.kategori === 'Güvenlik').length,
          icon: <ToggleLeft className="w-4 h-4" />,
        },
      ]}
      filters={[{ id: 'kat', label: 'kategori', options: ['Genel', 'Finans', 'İletişim', 'Güvenlik'], match: (row, v) => row.kategori === v }]}
      columns={[
        { key: 'anahtar', title: 'Anahtar', render: (row) => <code className="text-xs px-2 py-0.5 rounded bg-white/5">{String(row.anahtar)}</code> },
        {
          key: 'deger',
          title: 'Değer',
          render: (row) => <span className="text-emerald-300/90">{String(row.deger)}</span>,
        },
        { key: 'kategori', title: 'Grup' },
        {
          key: 'kritik',
          title: 'Önem',
          render: (row) => (row.kritik ? <Badge variant="error">Kritik</Badge> : <Badge variant="default">Standart</Badge>),
        },
        { key: 'sonDegisiklik', title: 'Güncelleme' },
        {
          key: 'aciklama',
          title: 'Not',
          render: (row) => <span className="text-sm text-gray-400 line-clamp-2 max-w-xs">{String(row.aciklama)}</span>,
        },
      ]}
    />
  );
}
