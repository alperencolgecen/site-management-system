import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Search, Plus } from 'lucide-react';

export default function VardiyalarPage() {
  const [search, setSearch] = useState('');

  const columns = [
    { key: 'id', title: 'ID' },
    { key: 'personel', title: 'Personel' },
    { key: 'tarih', title: 'Tarih' },
    { key: 'baslangic', title: 'Başlangıç' },
    { key: 'bitis', title: 'Bitiş' },
    { key: 'durum', title: 'Durum' },
  ];

  const data = [
    { id: 1, personel: 'Ahmet Yılmaz', tarih: '2024-01-15', baslangic: '08:00', bitis: '16:00', durum: 'Tamamlandı' },
    { id: 2, personel: 'Mehmet Kaya', tarih: '2024-01-15', baslangic: '16:00', bitis: '00:00', durum: 'Devam Ediyor' },
    { id: 3, personel: 'Ali Demir', tarih: '2024-01-16', baslangic: '00:00', bitis: '08:00', durum: 'Planlandı' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">Vardiyalar</h1>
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
