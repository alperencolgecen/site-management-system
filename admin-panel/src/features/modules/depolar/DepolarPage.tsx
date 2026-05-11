import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Search, Plus } from 'lucide-react';

export default function DepolarPage() {
  const [search, setSearch] = useState('');

  const columns = [
    { key: 'id', title: 'ID' },
    { key: 'ad', title: 'Depo Adı' },
    { key: 'site', title: 'Site' },
    { key: 'birim', title: 'Birim' },
    { key: 'durum', title: 'Durum' },
  ];

  const data = [
    { id: 1, ad: 'Depo 1', site: 'Güneş Sitesi', birim: 'A-101', durum: 'Dolu' },
    { id: 2, ad: 'Depo 2', site: 'Güneş Sitesi', birim: 'A-102', durum: 'Boş' },
    { id: 3, ad: 'Depo 3', site: 'Deniz Sitesi', birim: 'B-201', durum: 'Dolu' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">Depolar</h1>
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
