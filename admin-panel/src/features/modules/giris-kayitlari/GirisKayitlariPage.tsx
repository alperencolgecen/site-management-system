import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Search, Plus } from 'lucide-react';

export default function GirisKayitlariPage() {
  const [search, setSearch] = useState('');

  const columns = [
    { key: 'id', title: 'ID' },
    { key: 'sakin', title: 'Sakin' },
    { key: 'kartno', title: 'Kart No' },
    { key: 'tarih', title: 'Tarih' },
    { key: 'saat', title: 'Saat' },
    { key: 'yön', title: 'Yön' },
  ];

  const data = [
    { id: 1, sakin: 'Ali Veli', kartno: 'CARD001', tarih: '2024-01-15', saat: '08:30', yön: 'Giriş' },
    { id: 2, sakin: 'Fatma Yılmaz', kartno: 'CARD002', tarih: '2024-01-15', saat: '09:15', yön: 'Giriş' },
    { id: 3, sakin: 'Ali Veli', kartno: 'CARD001', tarih: '2024-01-15', saat: '18:45', yön: 'Çıkış' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">Giriş Kayıtları</h1>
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
