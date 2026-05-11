import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Search, Plus } from 'lucide-react';

export default function RolYetkiPage() {
  const [search, setSearch] = useState('');

  const columns = [
    { key: 'id', title: 'ID' },
    { key: 'rol', title: 'Rol' },
    { key: 'yetki', title: 'Yetki' },
    { key: 'durum', title: 'Durum' },
  ];

  const data = [
    { id: 1, rol: 'Admin', yetki: 'user.view', durum: 'Aktif' },
    { id: 2, rol: 'Admin', yetki: 'user.edit', durum: 'Aktif' },
    { id: 3, rol: 'Yönetici', yetki: 'site.view', durum: 'Aktif' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">Rol-Yetki Atamaları</h1>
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
