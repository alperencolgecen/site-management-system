import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Search, Plus } from 'lucide-react';

export default function HukukiTakiplerPage() {
  const [search, setSearch] = useState('');

  const columns = [
    { key: 'id', title: 'ID' },
    { key: 'sakin', title: 'Sakin' },
    { key: 'avukat', title: 'Avukat' },
    { key: 'konu', title: 'Konu' },
    { key: 'tarih', title: 'Tarih' },
    { key: 'durum', title: 'Durum' },
  ];

  const data = [
    { id: 1, sakin: 'Ali Veli', avukat: 'Mehmet Kaya', konu: 'Aidat Takibi', tarih: '2024-01-15', durum: 'Devam Ediyor' },
    { id: 2, sakin: 'Fatma Yılmaz', avukat: 'Ayşe Demir', konu: 'Sözleşme İhlali', tarih: '2024-01-14', durum: 'Tamamlandı' },
    { id: 3, sakin: 'Hasan Demir', avukat: 'Ali Yılmaz', konu: 'Hasar Tazminatı', tarih: '2024-01-13', durum: 'Beklemede' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">Hukuki Takipler</h1>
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
