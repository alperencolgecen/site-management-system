import { StandardModulePage } from '../_shared/StandardModulePage';
import { durumBadge } from '../_shared/durumBadge';

const data: Record<string, unknown>[] = [
  { id: 1, ad: 'Can Demir', kimlik: '***901', ziyaretEdilen: 'Ali Veli / A-101', giris: '2025-05-12 10:05', cikis: '—', durum: 'İçeride', kartNo: 'Z-1044' },
  { id: 2, ad: 'Servis Teknik', kimlik: 'Şirket kartı', ziyaretEdilen: 'Site yönetimi', giris: '2025-05-11 14:20', cikis: '2025-05-11 16:05', durum: 'Çıkış yapıldı', kartNo: 'Z-1038' },
  { id: 3, ad: 'Ayşe Yurt', kimlik: '***442', ziyaretEdilen: 'Fatma Yılmaz / B-205', giris: '2025-05-10 18:12', cikis: '2025-05-10 19:40', durum: 'Çıkış yapıldı', kartNo: 'Z-1021' },
];

export default function ZiyaretciKayitlariPage() {
  return (
    <StandardModulePage
      title="Ziyaretçi Kayıtları"
      subtitle="Giriş — çıkış ve kart takibi"
      newButtonLabel="Ziyaretçi Kaydı"
      searchPlaceholder="Ad veya ziyaret edilen ara..."
      data={data}
      stats={[
        { label: 'Kayıt', value: data.length },
        { label: 'İçeride', value: data.filter((r) => r.durum === 'İçeride').length, cardClass: 'bg-gradient-to-br from-blue-600/15 border-blue-500/25' },
        { label: 'Bugün çıkan', value: data.filter((r) => r.durum === 'Çıkış yapıldı').length },
        { label: 'Aktif kart', value: data.filter((r) => r.durum === 'İçeride').length },
      ]}
      filters={[
        {
          id: 'durum',
          label: 'durum',
          options: ['İçeride', 'Çıkış yapıldı'],
          match: (row, v) => row.durum === v,
        },
      ]}
      columns={[
        { key: 'ad', title: 'Ziyaretçi' },
        { key: 'kimlik', title: 'Kimlik' },
        {
          key: 'ziyaretEdilen',
          title: 'Kime',
          render: (row) => <span className="line-clamp-2 max-w-[200px]">{String(row.ziyaretEdilen)}</span>,
        },
        { key: 'giris', title: 'Giriş' },
        { key: 'cikis', title: 'Çıkış' },
        { key: 'kartNo', title: 'Kart' },
        { key: 'durum', title: 'Durum', render: (row) => durumBadge(String(row.durum)) },
      ]}
    />
  );
}
