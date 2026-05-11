import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Search, Plus } from 'lucide-react';

export default function OtoparkAlanlariPage() {
  const [search, setSearch] = useState('');

  const columns = [
    { key: 'id', title: 'ID' },
    { key: 'alan', title: 'Alan No' },
    { key: 'site', title: 'Site' },
    { key: 'tip', title: 'Tip' },
    { key: 'durum', title: 'Durum' },
  ];

  const data = [
    { id: 1, alan: 'A-01', site: 'Güneş Sitesi', tip: 'Kapalı', durum: 'Dolu' },
    { id: 2, alan: 'A-02', site: 'Güneş Sitesi', tip: 'Kapalı', durum: 'Boş' },
    { id: 3, alan: 'B-01', site: 'Deniz Sitesi', tip: 'Açık', durum: 'Dolu' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">Otopark Alanları</h1>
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
