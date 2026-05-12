import { StandardModulePage } from '../_shared/StandardModulePage';

const data: Record<string, unknown>[] = [
  { id: 1, kullanici: 'admin@site.com', modul: 'Ödemeler', islem: 'DELETE', kayitId: 'pay-992', ip: '10.0.1.12', tarih: '2025-05-12 08:44', sonuc: 'Başarılı' },
  { id: 2, kullanici: 'finans@site.com', modul: 'Giderler', islem: 'UPDATE', kayitId: 'exp-441', ip: '10.0.1.44', tarih: '2025-05-11 17:02', sonuc: 'Başarılı' },
  { id: 3, kullanici: 'api-service', modul: 'Sakinler', islem: 'EXPORT', kayitId: 'bulk', ip: '10.0.5.2', tarih: '2025-05-11 03:10', sonuc: 'Başarılı' },
  { id: 4, kullanici: 'guest', modul: 'Auth', islem: 'LOGIN_FAIL', kayitId: '—', ip: '91.44.12.10', tarih: '2025-05-10 23:41', sonuc: 'Başarısız' },
];

export default function DenetimLoglariPage() {
  return (
    <StandardModulePage
      title="Denetim Logları"
      subtitle="Kritik işlemlerin iz kaydı (salt okunur)"
      newButtonLabel="Dışa Aktar"
      searchPlaceholder="Kullanıcı, modül veya IP ara..."
      data={data}
      stats={[
        { label: 'Kayıt', value: data.length },
        { label: 'Başarılı', value: data.filter((r) => r.sonuc === 'Başarılı').length },
        { label: 'Başarısız', value: data.filter((r) => r.sonuc === 'Başarısız').length },
        { label: 'Modül çeşidi', value: new Set(data.map((r) => r.modul)).size },
      ]}
      filters={[
        {
          id: 'mod',
          label: 'modül',
          options: ['Ödemeler', 'Giderler', 'Sakinler', 'Auth'],
          match: (row, v) => row.modul === v,
        },
        {
          id: 'islem',
          label: 'işlem',
          options: ['DELETE', 'UPDATE', 'EXPORT', 'LOGIN_FAIL'],
          match: (row, v) => row.islem === v,
        },
      ]}
      columns={[
        { key: 'tarih', title: 'Zaman' },
        { key: 'kullanici', title: 'İşlem yapan' },
        { key: 'modul', title: 'Modül' },
        { key: 'islem', title: 'İşlem' },
        { key: 'kayitId', title: 'Kayıt' },
        { key: 'ip', title: 'IP' },
        { key: 'sonuc', title: 'Sonuç' },
      ]}
    />
  );
}
