import { Landmark, Hammer, Pause, Wallet } from 'lucide-react';
import { StandardModulePage } from '../_shared/StandardModulePage';
import { durumBadge } from '../_shared/durumBadge';

const data: Record<string, unknown>[] = [
  { id: 1, konu: 'Aidat icra', borclu: 'Kooperatif üyesi', tutar: 42000, asama: 'Ödeme emri', avukat: 'Mehmet Hukuk', durum: 'Devam' },
  { id: 2, konu: 'Ortak alan tahliyesi', borclu: 'Ticari ünite B-12', tutar: 0, asama: 'Dava açıldı', avukat: 'Ayşe & Ortakları', durum: 'Devam' },
  { id: 3, konu: 'Hasar tazminatı', borclu: 'Komşu birim C-44', tutar: 18500, asama: 'Uzlaşma', avukat: 'Legal Partners', durum: 'Kapandı' },
  { id: 4, konu: 'Kapıcı alacağı', borclu: 'Yönetim şirketi', tutar: 72000, asama: 'İhtar', avukat: 'Mehmet Hukuk', durum: 'Bekliyor' },
];

export default function HukukiTakiplerPage() {
  const tutarToplam = data.reduce((a, r) => a + (r.tutar as number), 0);
  return (
    <StandardModulePage
      title="Hukuki Takipler"
      subtitle="Aşama ve risk tutarı aynı ekranda; kapalı dosyalar sakin görünümde."
      newButtonLabel="Dosya aç"
      accentColor="#78716c"
      modalFieldPriority={['konu', 'asama', 'durum', 'tutar', 'borclu']}
      modalTitle="Dosya özeti"
      searchPlaceholder="Konu veya avukat ara..."
      data={data}
      stats={[
        { label: 'Dosya', value: data.length, icon: <Landmark className="w-4 h-4" /> },
        {
          label: 'Devam eden',
          value: data.filter((r) => r.durum === 'Devam').length,
          icon: <Hammer className="w-4 h-4" />,
          cardClass: 'bg-gradient-to-br from-amber-500/10 to-transparent border-amber-500/25',
        },
        {
          label: 'Bekleyen',
          value: data.filter((r) => r.durum === 'Bekliyor').length,
          icon: <Pause className="w-4 h-4" />,
        },
        {
          label: 'Tutar göstergesi',
          value: `${(tutarToplam / 1000).toFixed(0)}K ₺`,
          hint: 'Örnek veri',
          icon: <Wallet className="w-4 h-4" />,
        },
      ]}
      filters={[
        { id: 'asama', label: 'aşama', options: ['Ödeme emri', 'Dava açıldı', 'Uzlaşma', 'İhtar'], match: (row, v) => row.asama === v },
        { id: 'durum', label: 'durum', options: ['Devam', 'Kapandı', 'Bekliyor'], match: (row, v) => row.durum === v },
      ]}
      columns={[
        {
          key: 'konu',
          title: 'Konu',
          render: (row) => <span className="font-medium text-white">{String(row.konu)}</span>,
        },
        {
          key: 'borclu',
          title: 'Taraf',
          render: (row) => <span className="text-sm text-gray-400 max-w-[200px] line-clamp-2">{String(row.borclu)}</span>,
        },
        {
          key: 'tutar',
          title: 'Tutar',
          render: (row) => <span className="tabular-nums text-gray-300">{Number(row.tutar).toLocaleString('tr-TR')} ₺</span>,
        },
        { key: 'asama', title: 'Aşama' },
        { key: 'avukat', title: 'Büro' },
        { key: 'durum', title: 'Durum', render: (row) => durumBadge(String(row.durum)) },
      ]}
    />
  );
}
