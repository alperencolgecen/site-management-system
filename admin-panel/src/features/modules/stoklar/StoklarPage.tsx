import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Search, Plus } from 'lucide-react';

export default function StoklarPage() {
  const [search, setSearch] = useState('');

  const columns = [
    { key: 'id', title: 'ID' },
    { key: 'urun', title: 'Ürün' },
    { key: 'kategori', title: 'Kategori' },
    { key: 'miktar', title: 'Miktar' },
    { key: 'birim', title: 'Birim' },
    { key: 'durum', title: 'Durum' },
  ];

  const data = [
    { id: 1, urun: 'Ampul', kategori: 'Elektrik', miktar: '50', birim: 'Adet', durum: 'Yeterli' },
    { id: 2, urun: 'Temizlik Malzemesi', kategori: 'Temizlik', miktar: '20', birim: 'Adet', durum: 'Yeterli' },
    { id: 3, urun: 'Klozet Kapak', kategori: 'Tesisat', miktar: '5', birim: 'Adet', durum: 'Kritik' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">Stoklar</h1>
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
