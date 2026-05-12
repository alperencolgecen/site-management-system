import { FileHeart, Check, Clock3, Undo2 } from 'lucide-react';
import { StandardModulePage } from '../_shared/StandardModulePage';
import { durumBadge } from '../_shared/durumBadge';

const data: Record<string, unknown>[] = [
  { id: 1, kullanici: 'Ali Veli', tur: 'Pazarlama iletişimi', versiyon: 'v2', tarih: '2025-01-10', kanal: 'Portal', durum: 'Onaylı', iptalHakki: '30 gün' },
  { id: 2, kullanici: 'Fatma Yılmaz', tur: 'Push bildirim', versiyon: 'v1', tarih: '2025-03-02', kanal: 'Mobil', durum: 'Onaylı', iptalHakki: '30 gün' },
  { id: 3, kullanici: 'Hasan Demir', tur: 'Kişisel veri işleme', versiyon: 'v2', tarih: '2024-11-20', kanal: 'E-posta', durum: 'Geri çekildi', iptalHakki: '—' },
  { id: 4, kullanici: 'Ayşe Kaya', tur: 'Çerezler', versiyon: 'v1', tarih: '2025-05-01', kanal: 'Portal', durum: 'Bekliyor', iptalHakki: '—' },
];

export default function KullaniciRizalariPage() {
  return (
    <StandardModulePage
      title="Kullanıcı Rızaları"
      subtitle="Hangi metin sürümünde, hangi kanaldan onaylandı — tek bakışta."
      newButtonLabel="Kayıt ekle"
      accentColor="#f472b6"
      modalFieldPriority={['kullanici', 'tur', 'durum', 'versiyon', 'tarih']}
      modalTitle="Rıza"
      searchPlaceholder="Kullanıcı veya tür ara..."
      data={data}
      stats={[
        { label: 'Kayıt', value: data.length, icon: <FileHeart className="w-4 h-4" /> },
        {
          label: 'Onaylı',
          value: data.filter((r) => r.durum === 'Onaylı').length,
          icon: <Check className="w-4 h-4" />,
          cardClass: 'bg-gradient-to-br from-emerald-500/10 to-transparent border-emerald-500/25',
        },
        {
          label: 'Bekleyen',
          value: data.filter((r) => r.durum === 'Bekliyor').length,
          icon: <Clock3 className="w-4 h-4" />,
          cardClass: 'bg-gradient-to-br from-amber-500/10 to-transparent border-amber-500/25',
        },
        { label: 'Geri çekilen', value: data.filter((r) => r.durum === 'Geri çekildi').length, icon: <Undo2 className="w-4 h-4" /> },
      ]}
      filters={[{ id: 'durum', label: 'durum', options: ['Onaylı', 'Bekliyor', 'Geri çekildi'], match: (row, v) => row.durum === v }]}
      columns={[
        { key: 'kullanici', title: 'Kullanıcı' },
        { key: 'tur', title: 'Rıza' },
        { key: 'versiyon', title: 'Metin' },
        { key: 'tarih', title: 'Tarih' },
        { key: 'kanal', title: 'Kanal' },
        { key: 'iptalHakki', title: 'İptal' },
        { key: 'durum', title: 'Durum', render: (row) => durumBadge(String(row.durum)) },
      ]}
    />
  );
}
