import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Search, Plus } from 'lucide-react';

export default function IzinTalepleriPage() {
  const [search, setSearch] = useState('');

  const columns = [
    { key: 'id', title: 'ID' },
    { key: 'personel', title: 'Personel' },
    { key: 'bastarih', title: 'Başlangıç' },
    { key: 'bittarih', title: 'Bitiş' },
    { key: 'tip', title: 'İzin Tipi' },
    { key: 'durum', title: 'Durum' },
  ];

  const data = [
    { id: 1, personel: 'Ahmet Yılmaz', bastarih: '2024-02-01', bittarih: '2024-02-05', tip: 'Yıllık İzin', durum: 'Onaylandı' },
    { id: 2, personel: 'Mehmet Kaya', bastarih: '2024-01-20', bittarih: '2024-01-21', tip: 'Hastalık', durum: 'Onaylandı' },
    { id: 3, personel: 'Ali Demir', bastarih: '2024-03-01', bittarih: '2024-03-03', tip: 'Mazeret', durum: 'Bekliyor' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">İzin Talepleri</h1>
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
