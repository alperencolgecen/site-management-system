import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Search, Plus } from 'lucide-react';

export default function BakimSozlesmeleriPage() {
  const [search, setSearch] = useState('');

  const columns = [
    { key: 'id', title: 'ID' },
    { key: 'firma', title: 'Firma' },
    { key: 'konu', title: 'Konu' },
    { key: 'baslangic', title: 'Başlangıç' },
    { key: 'bitis', title: 'Bitiş' },
    { key: 'durum', title: 'Durum' },
  ];

  const data = [
    { id: 1, firma: 'Asansör A.Ş.', konu: 'Asansör Bakımı', baslangic: '2024-01-01', bitis: '2024-12-31', durum: 'Aktif' },
    { id: 2, firma: 'Havuz Ltd.', konu: 'Havuz Bakımı', baslangic: '2024-01-01', bitis: '2024-12-31', durum: 'Aktif' },
    { id: 3, firma: 'Güvenlik A.Ş.', konu: 'Kamera Sistemleri', baslangic: '2024-01-01', bitis: '2024-06-30', durum: 'Aktif' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">Bakım Sözleşmeleri</h1>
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
