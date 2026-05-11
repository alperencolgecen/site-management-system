import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Search, Plus } from 'lucide-react';

export default function KullaniciRizalariPage() {
  const [search, setSearch] = useState('');

  const columns = [
    { key: 'id', title: 'ID' },
    { key: 'kullanici', title: 'Kullanıcı' },
    { key: 'rizatipi', title: 'Rıza Tipi' },
    { key: 'tarih', title: 'Tarih' },
    { key: 'durum', title: 'Durum' },
  ];

  const data = [
    { id: 1, kullanici: 'Ahmet Yılmaz', rizatipi: 'E-posta iletişimi', tarih: '2024-01-15', durum: 'Onaylı' },
    { id: 2, kullanici: 'Ayşe Demir', rizatipi: 'SMS iletişimi', tarih: '2024-01-14', durum: 'Onaylı' },
    { id: 3, kullanici: 'Mehmet Kaya', rizatipi: 'Pazarlama', tarih: '2024-01-13', durum: 'Red' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">Kullanıcı Rızaları</h1>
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
