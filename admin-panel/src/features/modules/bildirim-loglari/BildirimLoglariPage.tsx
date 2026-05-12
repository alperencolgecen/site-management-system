import { Bell, Zap, ZapOff, Timer } from 'lucide-react';
import { StandardModulePage } from '../_shared/StandardModulePage';
import { durumBadge } from '../_shared/durumBadge';

const data: Record<string, unknown>[] = [
  { id: 1, kanal: 'Push', olay: 'Ödeme alındı', alici: 'user-104', tetik: 'Ödeme servisi', tarih: '2025-05-12 09:01', durum: 'İletildi', latencyMs: 120 },
  { id: 2, kanal: 'E-posta', olay: 'Aidat hatırlatma', alici: 'batch-458', tetik: 'Zamanlayıcı', tarih: '2025-05-12 08:30', durum: 'İletildi', latencyMs: 890 },
  { id: 3, kanal: 'SMS', olay: 'OTP kodu', alici: '+90532***', tetik: 'Kimlik servisi', tarih: '2025-05-11 22:14', durum: 'Başarısız', latencyMs: 0 },
  { id: 4, kanal: 'Webhook', olay: 'IoT alarm', alici: 'integrasyon-x', tetik: 'IoT gateway', tarih: '2025-05-11 19:44', durum: 'İletildi', latencyMs: 340 },
];

export default function BildirimLoglariPage() {
  const avg = Math.round(data.reduce((a, r) => a + (r.latencyMs as number), 0) / data.length);
  return (
    <StandardModulePage
      title="Bildirim Logları"
      subtitle="Kanal bazlı teslim; gecikme yalnızca sayısal — görsel karmaşa yok."
      newButtonLabel="Test bildirimi"
      accentColor="#fbbf24"
      modalFieldPriority={['olay', 'kanal', 'durum', 'tarih', 'latencyMs']}
      modalTitle="Teslim satırı"
      fieldLabels={{ latencyMs: 'Gecikme (ms)', tetik: 'Tetikleyen' }}
      searchPlaceholder="Olay veya alıcı ara..."
      data={data}
      stats={[
        { label: 'Kayıt', value: data.length, icon: <Bell className="w-4 h-4" /> },
        {
          label: 'İletildi',
          value: data.filter((r) => r.durum === 'İletildi').length,
          icon: <Zap className="w-4 h-4" />,
          cardClass: 'bg-gradient-to-br from-emerald-500/10 to-transparent border-emerald-500/25',
        },
        {
          label: 'Başarısız',
          value: data.filter((r) => r.durum === 'Başarısız').length,
          icon: <ZapOff className="w-4 h-4" />,
          cardClass: 'bg-gradient-to-br from-red-500/10 to-transparent border-red-500/25',
        },
        { label: 'Ort. gecikme', value: `${avg} ms`, icon: <Timer className="w-4 h-4" /> },
      ]}
      filters={[
        { id: 'kanal', label: 'kanal', options: ['Push', 'E-posta', 'SMS', 'Webhook'], match: (row, v) => row.kanal === v },
        { id: 'durum', label: 'durum', options: ['İletildi', 'Başarısız'], match: (row, v) => row.durum === v },
      ]}
      columns={[
        { key: 'tarih', title: 'Zaman' },
        { key: 'kanal', title: 'Kanal' },
        {
          key: 'olay',
          title: 'Olay',
          render: (row) => <span className="text-sm text-white">{String(row.olay)}</span>,
        },
        { key: 'alici', title: 'Alıcı' },
        { key: 'tetik', title: 'Kaynak' },
        { key: 'latencyMs', title: 'ms', render: (row) => <span className="tabular-nums text-gray-400">{String(row.latencyMs)}</span> },
        { key: 'durum', title: 'Durum', render: (row) => durumBadge(String(row.durum)) },
      ]}
    />
  );
}
