import { Car, CircleParking, MapPinned, Activity } from 'lucide-react';
import { StandardModulePage } from '../_shared/StandardModulePage';
import { durumBadge } from '../_shared/durumBadge';

const data: Record<string, unknown>[] = [
  { id: 1, kod: 'P-A12', site: 'Güneş Sitesi', tip: 'Kapalı', blok: 'A Blok', kat: '-1', durum: 'Dolu', sahip: 'Ali Veli', plaka: '34 ABC 12' },
  { id: 2, kod: 'P-B03', site: 'Güneş Sitesi', tip: 'Açık', blok: 'B Blok', kat: 'Zemin', durum: 'Boş', sahip: '—', plaka: '—' },
  { id: 3, kod: 'P-D07', site: 'Deniz Sitesi', tip: 'Kapalı', blok: 'D Blok', kat: '-2', durum: 'Rezerve', sahip: 'Site Yönetimi', plaka: '—' },
  { id: 4, kod: 'P-OR21', site: 'Orman Sitesi', tip: 'Zemin', blok: 'F Blok', kat: 'Açık Alan', durum: 'Dolu', sahip: 'Fatma Yılmaz', plaka: '06 XY 901' },
  { id: 5, kod: 'P-YR05', site: 'Yıldız Residence', tip: 'Misafir', blok: 'Giriş', kat: '1', durum: 'Beklemede', sahip: 'Misafir', plaka: '34 TMP 44' },
];

export default function OtoparkAlanlariPage() {
  return (
    <StandardModulePage
      title="Otopark Alanları"
      subtitle="Kapalı / açık alanlar ve plaka eşlemesi; doluluk durumu rozetle."
      newButtonLabel="Alan ekle"
      accentColor="#38bdf8"
      modalFieldPriority={['kod', 'plaka', 'durum', 'site', 'sahip']}
      modalTitle="Otopark alanı"
      searchPlaceholder="Kod, plaka veya sakin ara..."
      data={data}
      stats={[
        { label: 'Alan', value: data.length, icon: <Car className="w-4 h-4" /> },
        {
          label: 'Dolu',
          value: data.filter((r) => r.durum === 'Dolu').length,
          icon: <CircleParking className="w-4 h-4" />,
          cardClass: 'bg-gradient-to-br from-sky-500/10 to-transparent border-sky-500/25',
        },
        { label: 'Boş', value: data.filter((r) => r.durum === 'Boş').length, icon: <MapPinned className="w-4 h-4" /> },
        {
          label: 'Kapalı tip',
          value: data.filter((r) => r.tip === 'Kapalı').length,
          icon: <Activity className="w-4 h-4" />,
        },
      ]}
      filters={[
        {
          id: 'site',
          label: 'site',
          options: ['Güneş Sitesi', 'Deniz Sitesi', 'Orman Sitesi', 'Yıldız Residence'],
          match: (row, v) => row.site === v,
        },
        {
          id: 'durum',
          label: 'durum',
          options: ['Dolu', 'Boş', 'Rezerve', 'Beklemede'],
          match: (row, v) => row.durum === v,
        },
      ]}
      columns={[
        { key: 'kod', title: 'Kod' },
        { key: 'site', title: 'Site' },
        { key: 'tip', title: 'Tip' },
        {
          key: 'konum',
          title: 'Konum',
          render: (row) => (
            <div>
              <div className="text-white text-sm">{String(row.blok)}</div>
              <div className="text-xs text-gray-500">{String(row.kat)}</div>
            </div>
          ),
        },
        { key: 'sahip', title: 'Tahsis' },
        { key: 'plaka', title: 'Plaka' },
        { key: 'durum', title: 'Durum', render: (row) => durumBadge(String(row.durum)) },
      ]}
    />
  );
}
