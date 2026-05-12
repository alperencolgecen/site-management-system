import { StandardModulePage } from '../_shared/StandardModulePage';
import { durumBadge } from '../_shared/durumBadge';

const data: Record<string, unknown>[] = [
  { id: 1, kimlik: 'Kart ****901', tip: 'Sakin', birim: 'A-101', kanal: 'Ana kapı', tarih: '2025-05-12 09:14', sonuc: 'Başarılı', sureSn: 1.2 },
  { id: 2, kimlik: 'Plaka 34 ABC 12', tip: 'Misafir', birim: '—', kanal: 'Otopark', tarih: '2025-05-12 08:58', sonuc: 'Başarılı', sureSn: 2.4 },
  { id: 3, kimlik: 'PIN denemesi', tip: 'Personel', birim: 'Teknik', kanal: 'Yan kapı', tarih: '2025-05-11 23:02', sonuc: 'Başarısız', sureSn: 0 },
];

export default function GirisKayitlariPage() {
  return (
    <StandardModulePage
      title="Giriş Kayıtları"
      subtitle="Kart, plaka ve PIN ile geçiş olayları"
      newButtonLabel="Rapor"
      searchPlaceholder="Kimlik veya kanal ara..."
      data={data}
      stats={[
        { label: 'Kayıt', value: data.length },
        { label: 'Başarılı', value: data.filter((r) => r.sonuc === 'Başarılı').length },
        { label: 'Başarısız', value: data.filter((r) => r.sonuc === 'Başarısız').length },
        { label: 'Ort. süre sn', value: (data.reduce((a, r) => a + (r.sureSn as number), 0) / data.length).toFixed(1) },
      ]}
      filters={[
        {
          id: 'tip',
          label: 'tip',
          options: ['Sakin', 'Misafir', 'Personel'],
          match: (row, v) => row.tip === v,
        },
        {
          id: 'sonuc',
          label: 'sonuç',
          options: ['Başarılı', 'Başarısız'],
          match: (row, v) => row.sonuc === v,
        },
      ]}
      columns={[
        { key: 'tarih', title: 'Zaman' },
        { key: 'kimlik', title: 'Kimlik' },
        { key: 'tip', title: 'Tip' },
        { key: 'birim', title: 'Birim' },
        { key: 'kanal', title: 'Kanal' },
        { key: 'sureSn', title: 'sn' },
        { key: 'sonuc', title: 'Sonuç', render: (row) => durumBadge(String(row.sonuc)) },
      ]}
    />
  );
}
