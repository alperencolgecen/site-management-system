import { FileSignature, ShieldCheck, BellRing, Wallet } from 'lucide-react';
import { StandardModulePage } from '../_shared/StandardModulePage';
import { durumBadge } from '../_shared/durumBadge';

const data: Record<string, unknown>[] = [
  { id: 1, firma: 'Asansör A.Ş.', konu: 'Periyodik bakım', baslangic: '2024-01-01', bitis: '2025-12-31', tutarAy: 12000, otomatikYenileme: true, durum: 'Aktif' },
  { id: 2, firma: 'Havuz Ltd.', konu: 'Kimyasal ve filtre', baslangic: '2024-03-01', bitis: '2025-02-28', tutarAy: 4500, otomatikYenileme: true, durum: 'Aktif' },
  { id: 3, firma: 'SecureCam', konu: 'Kamera SLA', baslangic: '2024-06-01', bitis: '2025-05-31', tutarAy: 7800, otomatikYenileme: false, durum: 'Uyarı' },
  { id: 4, firma: 'Yeşil Peyzaj', konu: 'Bahçe bakımı', baslangic: '2025-01-01', bitis: '2025-12-31', tutarAy: 9000, otomatikYenileme: true, durum: 'Aktif' },
  { id: 5, firma: 'Jeneratör Pro', konu: 'Aylık servis', baslangic: '2023-08-01', bitis: '2024-07-31', tutarAy: 6000, otomatikYenileme: false, durum: 'Pasif' },
];

export default function BakimSozlesmeleriPage() {
  return (
    <StandardModulePage
      title="Bakım Sözleşmeleri"
      subtitle="Firma, konu ve aylık maliyet; yenileme ve uyarılar kontrollü görünsün."
      newButtonLabel="Sözleşme ekle"
      accentColor="#fbbf24"
      modalFieldPriority={['firma', 'konu', 'tutarAy', 'durum', 'baslangic', 'bitis']}
      modalTitle="Sözleşme"
      searchPlaceholder="Firma veya konu ara..."
      data={data}
      stats={[
        { label: 'Kayıt', value: data.length, icon: <FileSignature className="w-4 h-4" /> },
        {
          label: 'Aktif',
          value: data.filter((r) => r.durum === 'Aktif').length,
          icon: <ShieldCheck className="w-4 h-4" />,
          cardClass: 'bg-gradient-to-br from-emerald-500/10 to-transparent border-emerald-500/25',
        },
        {
          label: 'Yenileme / uyarı',
          value: data.filter((r) => r.durum === 'Uyarı').length,
          icon: <BellRing className="w-4 h-4" />,
          cardClass: 'bg-gradient-to-br from-amber-500/10 to-transparent border-amber-500/25',
        },
        {
          label: 'Aylık toplam',
          value: `${(data.reduce((a, r) => a + (r.tutarAy as number), 0) / 1000).toFixed(1)}K ₺`,
          icon: <Wallet className="w-4 h-4" />,
        },
      ]}
      filters={[{ id: 'durum', label: 'durum', options: ['Aktif', 'Uyarı', 'Pasif'], match: (row, v) => row.durum === v }]}
      columns={[
        { key: 'firma', title: 'Firma' },
        {
          key: 'konu',
          title: 'Konu',
          render: (row) => <span className="line-clamp-2 max-w-[200px]">{String(row.konu)}</span>,
        },
        {
          key: 'donem',
          title: 'Dönem',
          render: (row) => (
            <div className="text-sm">
              <div className="text-gray-300">{String(row.baslangic)}</div>
              <div className="text-xs text-gray-500">{String(row.bitis)}</div>
            </div>
          ),
        },
        {
          key: 'tutarAy',
          title: 'Aylık',
          render: (row) => <span className="text-emerald-400/95 tabular-nums font-medium">{Number(row.tutarAy).toLocaleString('tr-TR')} ₺</span>,
        },
        {
          key: 'otomatikYenileme',
          title: 'Yenileme',
          render: (row) => (row.otomatikYenileme ? <span className="text-emerald-400/90 text-sm">Otomatik</span> : <span className="text-gray-500 text-sm">Manuel</span>),
        },
        { key: 'durum', title: 'Durum', render: (row) => durumBadge(String(row.durum)) },
      ]}
    />
  );
}
