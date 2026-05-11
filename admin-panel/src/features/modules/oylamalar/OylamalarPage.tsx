import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Search, Plus } from 'lucide-react';

export default function OylamalarPage() {
  const [search, setSearch] = useState('');

  const columns = [
    { key: 'id', title: 'ID' },
    { key: 'konu', title: 'Konu' },
    { key: 'bastarih', title: 'Başlangıç' },
    { key: 'bittarih', title: 'Bitiş' },
    { key: 'katilim', title: 'Katılım' },
    { key: 'durum', title: 'Durum' },
  ];

  const data = [
    { id: 1, konu: 'Aidat Artışı', bastarih: '2024-01-01', bittarih: '2024-01-15', katilim: '80%', durum: 'Tamamlandı' },
    { id: 2, konu: 'Tadilat Projesi', bastarih: '2024-02-01', bittarih: '2024-02-15', katilim: '75%', durum: 'Devam Ediyor' },
    { id: 3, konu: 'Yeni Yönetici Seçimi', bastarih: '2024-03-01', bittarih: '2024-03-15', katilim: '0%', durum: 'Planlandı' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">Oylamalar</h1>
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
