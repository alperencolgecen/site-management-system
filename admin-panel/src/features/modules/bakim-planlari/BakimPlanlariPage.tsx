import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Search, Plus } from 'lucide-react';

export default function BakimPlanlariPage() {
  const [search, setSearch] = useState('');

  const columns = [
    { key: 'id', title: 'ID' },
    { key: 'ad', title: 'Plan Adı' },
    { key: 'periyot', title: 'Periyot' },
    { key: 'sonrakibakim', title: 'Sonraki Bakım' },
    { key: 'sorumlu', title: 'Sorumlu' },
    { key: 'durum', title: 'Durum' },
  ];

  const data = [
    { id: 1, ad: 'Asansör Bakımı', periyot: 'Aylık', sonrakibakim: '2024-02-15', sorumlu: 'Teknik Ekip', durum: 'Planlandı' },
    { id: 2, ad: 'Havuz Bakımı', periyot: 'Haftalık', sonrakibakim: '2024-01-22', sorumlu: 'Temizlik Ekip', durum: 'Planlandı' },
    { id: 3, ad: 'Jeneratör Bakımı', periyot: '3 Aylık', sonrakibakim: '2024-04-01', sorumlu: 'Teknik Ekip', durum: 'Planlandı' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">Bakım Planları</h1>
        <Button variant="primary"><Plus className="w-4 h-4" /> Yeni Ekle</Button>
      </div>
      <Card>
        <div className="flex items-center gap-4 mb-4">
          <Input
            placeholder="Ara..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Table columns={columns} data={data} />
      </Card>
    </div>
  );
}
