import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Search, Plus } from 'lucide-react';

export default function DevriyeLoglariPage() {
  const [search, setSearch] = useState('');

  const columns = [
    { key: 'id', title: 'ID' },
    { key: 'personel', title: 'Personel' },
    { key: 'tarih', title: 'Tarih' },
    { key: 'saat', title: 'Saat' },
    { key: 'lokasyon', title: 'Lokasyon' },
    { key: 'durum', title: 'Durum' },
  ];

  const data = [
    { id: 1, personel: 'Ahmet Yılmaz', tarih: '2024-01-15', saat: '10:00', lokasyon: 'A Blok', durum: 'Normal' },
    { id: 2, personel: 'Ahmet Yılmaz', tarih: '2024-01-15', saat: '12:00', lokasyon: 'Otopark', durum: 'Normal' },
    { id: 3, personel: 'Mehmet Kaya', tarih: '2024-01-15', saat: '14:00', lokasyon: 'Havuz', durum: 'Anormal' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">Devriye Logları</h1>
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
