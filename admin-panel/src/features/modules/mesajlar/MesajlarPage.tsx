import { MessagesSquare, Send, MailOpen, PencilLine } from 'lucide-react';
import { StandardModulePage } from '../_shared/StandardModulePage';
import { durumBadge } from '../_shared/durumBadge';

const data: Record<string, unknown>[] = [
  { id: 1, gonderen: 'Yönetim', alici: 'Tüm sakinler', konu: 'Mayıs aidat hatırlatması', tarih: '2025-05-01 10:00', kanal: 'E-posta', durum: 'Gönderildi', okunmaOrani: '%94' },
  { id: 2, gonderen: 'Güvenlik', alici: 'A Blok', konu: 'Su kesintisi duyurusu', tarih: '2025-05-03 14:20', kanal: 'SMS', durum: 'Gönderildi', okunmaOrani: '%88' },
  { id: 3, gonderen: 'Site Yöneticisi', alici: 'Ali Veli', konu: 'Özel bilgilendirme', tarih: '2025-05-06 09:15', kanal: 'Portal', durum: 'Okundu', okunmaOrani: '%100' },
  { id: 4, gonderen: 'Finans', alici: 'Borçlu liste', konu: 'Ödeme planı', tarih: '2025-05-08 11:40', kanal: 'E-posta', durum: 'Taslak', okunmaOrani: '—' },
];

export default function MesajlarPage() {
  return (
    <StandardModulePage
      title="Mesajlar"
      subtitle="Kanal seçimi ve okunma oranı yan yana; taslaklar gri tonlu."
      newButtonLabel="Yeni ileti"
      accentColor="#818cf8"
      modalFieldPriority={['konu', 'alici', 'durum', 'kanal', 'gonderen']}
      modalTitle="İleti"
      fieldLabels={{ konu: 'Konu' }}
      searchPlaceholder="Konu veya alıcı ara..."
      data={data}
      stats={[
        { label: 'Kayıt', value: data.length, icon: <MessagesSquare className="w-4 h-4" /> },
        {
          label: 'Gönderildi',
          value: data.filter((r) => r.durum === 'Gönderildi').length,
          icon: <Send className="w-4 h-4" />,
          cardClass: 'bg-gradient-to-br from-indigo-500/10 to-transparent border-indigo-500/25',
        },
        {
          label: 'Okundu',
          value: data.filter((r) => r.durum === 'Okundu').length,
          icon: <MailOpen className="w-4 h-4" />,
          cardClass: 'bg-gradient-to-br from-emerald-500/10 to-transparent border-emerald-500/25',
        },
        {
          label: 'Taslak',
          value: data.filter((r) => r.durum === 'Taslak').length,
          icon: <PencilLine className="w-4 h-4" />,
          cardClass: 'bg-gradient-to-br from-slate-500/10 to-transparent border-slate-500/25',
        },
      ]}
      filters={[
        { id: 'kanal', label: 'kanal', options: ['E-posta', 'SMS', 'Portal'], match: (row, v) => row.kanal === v },
        { id: 'durum', label: 'durum', options: ['Gönderildi', 'Okundu', 'Taslak'], match: (row, v) => row.durum === v },
      ]}
      columns={[
        { key: 'tarih', title: 'Zaman' },
        { key: 'gonderen', title: 'Kimden' },
        { key: 'alici', title: 'Kime' },
        {
          key: 'konu',
          title: 'Konu',
          render: (row) => <span className="line-clamp-2 max-w-xs text-sm">{String(row.konu)}</span>,
        },
        { key: 'kanal', title: 'Kanal' },
        { key: 'okunmaOrani', title: 'Okunma' },
        { key: 'durum', title: 'Durum', render: (row) => durumBadge(String(row.durum)) },
      ]}
    />
  );
}
