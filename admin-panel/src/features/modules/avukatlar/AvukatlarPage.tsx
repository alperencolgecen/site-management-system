import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Search, Plus } from 'lucide-react';

export default function AvukatlarPage() {
  const [search, setSearch] = useState('');

  const columns = [
    { key: 'id', title: 'ID' },
    { key: 'ad', title: 'Ad' },
    { key: 'soyad', title: 'Soyad' },
    { key: 'baro', title: 'Baro' },
    { key: 'telefon', title: 'Telefon' },
    { key: 'durum', title: 'Durum' },
  ];

  const data = [
    { id: 1, ad: 'Mehmet', soyad: 'Kaya', baro: 'İstanbul', telefon: '5551234567', durum: 'Aktif' },
    { id: 2, ad: 'Ayşe', soyad: 'Demir', baro: 'Ankara', telefon: '5559876543', durum: 'Aktif' },
    { id: 3, ad: 'Ali', soyad: 'Yılmaz', baro: 'İzmir', telefon: '5554567890', durum: 'Aktif' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">Avukatlar</h1>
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
