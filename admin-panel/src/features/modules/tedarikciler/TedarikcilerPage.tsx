import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Search, Plus } from 'lucide-react';

export default function TedarikcilerPage() {
  const [search, setSearch] = useState('');

  const columns = [
    { key: 'id', title: 'ID' },
    { key: 'firma', title: 'Firma Adı' },
    { key: 'yetkili', title: 'Yetkili' },
    { key: 'telefon', title: 'Telefon' },
    { key: 'kategori', title: 'Kategori' },
    { key: 'durum', title: 'Durum' },
  ];

  const data = [
    { id: 1, firma: 'Temizlik A.Ş.', yetkili: 'Ahmet Yılmaz', telefon: '5551234567', kategori: 'Temizlik', durum: 'Aktif' },
    { id: 2, firma: 'Güvenlik Ltd.', yetkili: 'Mehmet Kaya', telefon: '5559876543', kategori: 'Güvenlik', durum: 'Aktif' },
    { id: 3, firma: 'Bakım Servisi', yetkili: 'Ali Demir', telefon: '5554567890', kategori: 'Bakım', durum: 'Aktif' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">Tedarikçiler</h1>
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
