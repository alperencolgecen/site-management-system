import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Search, Plus } from 'lucide-react';

export default function OdemelerPage() {
  const [search, setSearch] = useState('');

  const columns = [
    { key: 'id', title: 'ID' },
    { key: 'tarih', title: 'Tarih' },
    { key: 'sakin', title: 'Sakin' },
    { key: 'tutar', title: 'Tutar' },
    { key: 'tip', title: 'Tip' },
    { key: 'durum', title: 'Durum' },
  ];

  const data = [
    { id: 1, tarih: '2024-01-15', sakin: 'Ali Veli', tutar: '500₺', tip: 'Aidat', durum: 'Onaylandı' },
    { id: 2, tarih: '2024-01-14', sakin: 'Fatma Yılmaz', tutar: '600₺', tip: 'Aidat', durum: 'Onaylandı' },
    { id: 3, tarih: '2024-01-13', sakin: 'Hasan Demir', tutar: '200₺', tip: 'Fatura', durum: 'Bekliyor' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">Ödemeler</h1>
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
