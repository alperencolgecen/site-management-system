import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Search, Plus } from 'lucide-react';

export default function AnketlerPage() {
  const [search, setSearch] = useState('');

  const columns = [
    { key: 'id', title: 'ID' },
    { key: 'baslik', title: 'Başlık' },
    { key: 'bastarih', title: 'Başlangıç' },
    { key: 'bittarih', title: 'Bitiş' },
    { key: 'katilim', title: 'Katılım' },
    { key: 'durum', title: 'Durum' },
  ];

  const data = [
    { id: 1, baslik: 'Site Memnuniyeti', bastarih: '2024-01-01', bittarih: '2024-01-31', katilim: '85%', durum: 'Aktif' },
    { id: 2, baslik: 'Hizmet Kalitesi', bastarih: '2024-02-01', bittarih: '2024-02-28', katilim: '60%', durum: 'Aktif' },
    { id: 3, baslik: 'Aidat Değerlendirme', bastarih: '2023-12-01', bittarih: '2023-12-31', katilim: '75%', durum: 'Tamamlandı' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">Anketler</h1>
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
