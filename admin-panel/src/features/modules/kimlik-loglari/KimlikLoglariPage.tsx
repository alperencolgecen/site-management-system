import { Fingerprint, ShieldCheck, ShieldOff, Gauge } from 'lucide-react';
import { StandardModulePage } from '../_shared/StandardModulePage';
import { durumBadge } from '../_shared/durumBadge';

const data: Record<string, unknown>[] = [
  { id: 1, kullanici: 'admin@site.com', ip: '185.22.14.90', islem: 'Giriş', userAgent: 'Chrome / Win11', tarih: '2025-05-12 09:14', sonuc: 'Başarılı', risk: 'Düşük' },
  { id: 2, kullanici: 'finans@site.com', ip: '185.22.14.91', islem: 'Şifre sıfırlama', userAgent: 'Chrome / Win11', tarih: '2025-05-12 08:02', sonuc: 'Başarılı', risk: 'Orta' },
  { id: 3, kullanici: 'bilinmeyen', ip: '91.44.12.10', islem: 'Giriş', userAgent: 'curl', tarih: '2025-05-11 23:41', sonuc: 'Başarısız', risk: 'Yüksek' },
  { id: 4, kullanici: 'guvenlik@site.com', ip: '10.0.4.12', islem: 'API anahtarı yenileme', userAgent: 'Internal', tarih: '2025-05-11 18:30', sonuc: 'Başarılı', risk: 'Düşük' },
];

export default function KimlikLoglariPage() {
  return (
    <StandardModulePage
      title="Kimlik Logları"
      subtitle="Başarısız denemeleri ve yüksek riski agresif olmadan vurguladık."
      newButtonLabel="Rapor oluştur"
      secondaryActionLabel="Ham log indir"
      accentColor="#38bdf8"
      modalFieldPriority={['tarih', 'kullanici', 'islem', 'sonuc', 'ip']}
      modalTitle="Olay detayı"
      searchPlaceholder="Kullanıcı, IP veya işlem ara..."
      data={data}
      stats={[
        { label: 'Olay', value: data.length, icon: <Fingerprint className="w-4 h-4" /> },
        {
          label: 'Başarılı',
          value: data.filter((r) => r.sonuc === 'Başarılı').length,
          icon: <ShieldCheck className="w-4 h-4" />,
          cardClass: 'bg-gradient-to-br from-emerald-500/10 to-transparent border-emerald-500/25',
        },
        {
          label: 'Başarısız',
          value: data.filter((r) => r.sonuc === 'Başarısız').length,
          icon: <ShieldOff className="w-4 h-4" />,
          cardClass: 'bg-gradient-to-br from-red-500/10 to-transparent border-red-500/25',
        },
        { label: 'Yüksek risk', value: data.filter((r) => r.risk === 'Yüksek').length, icon: <Gauge className="w-4 h-4" /> },
      ]}
      filters={[
        { id: 'sonuc', label: 'sonuç', options: ['Başarılı', 'Başarısız'], match: (row, v) => row.sonuc === v },
        { id: 'islem', label: 'işlem', options: ['Giriş', 'Şifre sıfırlama', 'API anahtarı yenileme'], match: (row, v) => row.islem === v },
      ]}
      columns={[
        { key: 'tarih', title: 'Zaman' },
        { key: 'kullanici', title: 'Hesap' },
        { key: 'ip', title: 'IP' },
        { key: 'islem', title: 'İşlem' },
        {
          key: 'ua',
          title: 'İstemci',
          render: (row) => <span className="text-xs text-gray-500 truncate max-w-[160px] block">{String(row.userAgent)}</span>,
        },
        { key: 'sonuc', title: 'Sonuç', render: (row) => durumBadge(String(row.sonuc)) },
        { key: 'risk', title: 'Risk' },
      ]}
    />
  );
}
