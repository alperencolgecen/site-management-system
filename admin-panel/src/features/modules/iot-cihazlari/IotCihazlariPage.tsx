import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Search, Plus } from 'lucide-react';

export default function IotCihazlariPage() {
  const [search, setSearch] = useState('');

  const columns = [
    { key: 'id', title: 'ID' },
    { key: 'cihaz', title: 'Cihaz Adı' },
    { key: 'tip', title: 'Tip' },
    { key: 'lokasyon', title: 'Lokasyon' },
    { key: 'sonveri', title: 'Son Veri' },
    { key: 'durum', title: 'Durum' },
  ];

  const data = [
    { id: 1, cihaz: 'Sıcaklık Sensörü 1', tip: 'Sensör', lokasyon: 'A Blok', sonveri: '22°C', durum: 'Aktif' },
    { id: 2, cihaz: 'Nem Sensörü 1', tip: 'Sensör', lokasyon: 'A Blok', sonveri: '45%', durum: 'Aktif' },
    { id: 3, cihaz: 'Kamera 1', tip: 'Kamera', lokasyon: 'Giriş', sonveri: 'Online', durum: 'Aktif' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">IoT Cihazları</h1>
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
