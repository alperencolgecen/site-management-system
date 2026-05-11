import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Search, Plus } from 'lucide-react';

export default function IotUyarilariPage() {
  const [search, setSearch] = useState('');

  const columns = [
    { key: 'id', title: 'ID' },
    { key: 'cihaz', title: 'Cihaz' },
    { key: 'uyari', title: 'Uyarı' },
    { key: 'tarih', title: 'Tarih' },
    { key: 'onem', title: 'Önem' },
    { key: 'durum', title: 'Durum' },
  ];

  const data = [
    { id: 1, cihaz: 'Sıcaklık Sensörü 1', uyari: 'Sıcaklık yüksek', tarih: '2024-01-15 14:30', onem: 'Orta', durum: 'Aktif' },
    { id: 2, cihaz: 'Kamera 1', uyari: 'Bağlantı kesildi', tarih: '2024-01-14 09:15', onem: 'Yüksek', durum: 'Çözüldü' },
    { id: 3, cihaz: 'Nem Sensörü 1', uyari: 'Nem düşük', tarih: '2024-01-13 20:00', onem: 'Düşük', durum: 'Aktif' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">IoT Uyarıları</h1>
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
