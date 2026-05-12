import { Inbox, Search as SearchIcon, Hourglass, CheckCircle2 } from 'lucide-react';
import { StandardModulePage } from '../_shared/StandardModulePage';
import { durumBadge } from '../_shared/durumBadge';

const data: Record<string, unknown>[] = [
  { id: 1, talepci: 'Ali Veli', tip: 'Erişim', kanal: 'E-posta', tarih: '2025-05-02', sonGun: '2025-05-17', durum: 'İnceleme', referans: 'DSR-1023' },
  { id: 2, talepci: 'Fatma Yılmaz', tip: 'Silme', kanal: 'Portal', tarih: '2025-05-04', sonGun: '2025-05-19', durum: 'Bekliyor', referans: 'DSR-1024' },
  { id: 3, talepci: 'Hasan Demir', tip: 'Düzeltme', kanal: 'E-posta', tarih: '2025-05-06', sonGun: '2025-05-21', durum: 'Tamamlandı', referans: 'DSR-1025' },
  { id: 4, talepci: 'Ayşe Kaya', tip: 'İtiraz', kanal: 'Noter', tarih: '2025-05-08', sonGun: '2025-05-23', durum: 'İnceleme', referans: 'DSR-1026' },
];

export default function VeriTalepleriPage() {
  return (
    <StandardModulePage
      title="Veri Talepleri"
      subtitle="KVKK zaman çizelgesi için referans ve son tarih aynı satırda."
      newButtonLabel="Talep kaydı"
      accentColor="#2dd4bf"
      modalFieldPriority={['referans', 'talepci', 'tip', 'durum', 'sonGun']}
      modalTitle="Başvuru"
      searchPlaceholder="Başvuran veya referans ara..."
      data={data}
      stats={[
        { label: 'Kuyruk', value: data.length, icon: <Inbox className="w-4 h-4" /> },
        {
          label: 'İnceleme',
          value: data.filter((r) => r.durum === 'İnceleme').length,
          icon: <SearchIcon className="w-4 h-4" />,
          cardClass: 'bg-gradient-to-br from-cyan-500/10 to-transparent border-cyan-500/25',
        },
        {
          label: 'Bekleyen',
          value: data.filter((r) => r.durum === 'Bekliyor').length,
          icon: <Hourglass className="w-4 h-4" />,
          cardClass: 'bg-gradient-to-br from-amber-500/10 to-transparent border-amber-500/25',
        },
        {
          label: 'Kapanan',
          value: data.filter((r) => r.durum === 'Tamamlandı').length,
          icon: <CheckCircle2 className="w-4 h-4" />,
          cardClass: 'bg-gradient-to-br from-emerald-500/10 to-transparent border-emerald-500/25',
        },
      ]}
      filters={[
        { id: 'tip', label: 'tip', options: ['Erişim', 'Silme', 'Düzeltme', 'İtiraz'], match: (row, v) => row.tip === v },
        { id: 'durum', label: 'durum', options: ['İnceleme', 'Bekliyor', 'Tamamlandı'], match: (row, v) => row.durum === v },
      ]}
      columns={[
        { key: 'referans', title: 'Ref', render: (row) => <code className="text-xs">{String(row.referans)}</code> },
        { key: 'talepci', title: 'Başvuran' },
        { key: 'tip', title: 'Tür' },
        { key: 'kanal', title: 'Kanal' },
        { key: 'tarih', title: 'Alınma' },
        { key: 'sonGun', title: 'Son tarih', render: (row) => <span className="text-amber-200/90 text-sm">{String(row.sonGun)}</span> },
        { key: 'durum', title: 'Durum', render: (row) => durumBadge(String(row.durum)) },
      ]}
    />
  );
}
