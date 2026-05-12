import { StandardModulePage } from '../_shared/StandardModulePage';
import { durumBadge } from '../_shared/durumBadge';

const data: Record<string, unknown>[] = [
  { id: 1, malzeme: 'Asansör halat yağı', sku: 'YK-AS-01', depo: 'DEP-A1', miktar: 24, birim: 'L', kritikSeviye: 10, durum: 'Normal' },
  { id: 2, malzeme: 'Havuz klor', sku: 'KM-HV-02', depo: 'DEP-DZ1', miktar: 8, birim: 'kg', kritikSeviye: 15, durum: 'Kritik' },
  { id: 3, malzeme: 'Ampul LED T8', sku: 'LED-T8', depo: 'DEP-A1', miktar: 120, birim: 'adet', kritikSeviye: 40, durum: 'Normal' },
  { id: 4, malzeme: 'Yangın dolabı mühür', sku: 'YDM-01', depo: 'DEP-OR1', miktar: 5, birim: 'adet', kritikSeviye: 8, durum: 'Kritik' },
];

export default function StoklarPage() {
  return (
    <StandardModulePage
      title="Stoklar"
      subtitle="Depo bazlı malzeme seviyeleri"
      newButtonLabel="Stok Hareketi"
      searchPlaceholder="Malzeme veya SKU ara..."
      data={data}
      stats={[
        { label: 'Kalem', value: data.length },
        { label: 'Kritik', value: data.filter((r) => r.durum === 'Kritik').length, cardClass: 'bg-gradient-to-br from-red-600/15 border-red-500/25' },
        { label: 'Depo', value: new Set(data.map((r) => r.depo)).size },
        { label: 'Toplam adet/L', value: data.reduce((a, r) => a + (r.miktar as number), 0) },
      ]}
      filters={[
        {
          id: 'depo',
          label: 'depo',
          options: ['DEP-A1', 'DEP-DZ1', 'DEP-OR1'],
          match: (row, v) => row.depo === v,
        },
        {
          id: 'durum',
          label: 'durum',
          options: ['Normal', 'Kritik'],
          match: (row, v) => row.durum === v,
        },
      ]}
      columns={[
        { key: 'malzeme', title: 'Malzeme' },
        { key: 'sku', title: 'SKU' },
        { key: 'depo', title: 'Depo' },
        {
          key: 'miktar',
          title: 'Miktar',
          render: (row) => `${row.miktar} ${row.birim}`,
        },
        {
          key: 'kritik',
          title: 'Kritik eşik',
          render: (row) => `${row.kritikSeviye} ${row.birim}`,
        },
        { key: 'durum', title: 'Durum', render: (row) => durumBadge(String(row.durum)) },
      ]}
    />
  );
}
