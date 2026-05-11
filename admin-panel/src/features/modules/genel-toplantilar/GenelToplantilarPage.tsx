import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Search, Plus } from 'lucide-react';

export default function GenelToplantilarPage() {
  const [search, setSearch] = useState('');

  const columns = [
    { key: 'id', title: 'ID' },
    { key: 'konu', title: 'Konu' },
    { key: 'tarih', title: 'Tarih' },
    { key: 'saat', title: 'Saat' },
    { key: 'yer', title: 'Yer' },
    { key: 'durum', title: 'Durum' },
  ];

  const data = [
    { id: 1, konu: '2024 Yılı Bütçe Planlaması', tarih: '2024-02-15', saat: '19:00', yer: 'Toplantı Salonu', durum: 'Planlandı' },
    { id: 2, konu: 'Aidat Artışı Görüşmesi', tarih: '2024-01-20', saat: '18:30', yer: 'Site Klüp', durum: 'Tamamlandı' },
    { id: 3, konu: 'Bakım Onarım Çalışmaları', tarih: '2024-03-01', saat: '19:00', yer: 'Toplantı Salonu', durum: 'Planlandı' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">Genel Toplantılar</h1>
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
