import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Search, Plus } from 'lucide-react';

export default function EksikliklerPage() {
  const [search, setSearch] = useState('');

  const columns = [
    { key: 'id', title: 'ID' },
    { key: 'birim', title: 'Birim' },
    { key: 'konu', title: 'Konu' },
    { key: 'tarih', title: 'Tarih' },
    { key: 'oncelik', title: 'Öncelik' },
    { key: 'durum', title: 'Durum' },
  ];

  const data = [
    { id: 1, birim: 'A-101', konu: 'Kapı Kolu Arızası', tarih: '2024-01-15', oncelik: 'Yüksek', durum: 'Bekliyor' },
    { id: 2, birim: 'B-202', konu: 'Musluk Sızıntısı', tarih: '2024-01-14', oncelik: 'Orta', durum: 'İşlemde' },
    { id: 3, birim: 'C-305', konu: 'Boyama', tarih: '2024-01-13', oncelik: 'Düşük', durum: 'Tamamlandı' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">Eksiklikler</h1>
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
