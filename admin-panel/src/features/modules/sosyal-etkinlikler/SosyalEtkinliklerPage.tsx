import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Search, Plus } from 'lucide-react';

export default function SosyalEtkinliklerPage() {
  const [search, setSearch] = useState('');

  const columns = [
    { key: 'id', title: 'ID' },
    { key: 'ad', title: 'Etkinlik Adı' },
    { key: 'tarih', title: 'Tarih' },
    { key: 'saat', title: 'Saat' },
    { key: 'yer', title: 'Yer' },
    { key: 'durum', title: 'Durum' },
  ];

  const data = [
    { id: 1, ad: 'Yılbaşı Kutlaması', tarih: '2024-01-01', saat: '20:00', yer: 'Site Klüp', durum: 'Tamamlandı' },
    { id: 2, ad: 'Piknik', tarih: '2024-04-15', saat: '11:00', yer: 'Site Bahçesi', durum: 'Planlandı' },
    { id: 3, ad: 'Kahvaltı Buluşması', tarih: '2024-02-25', saat: '09:00', yer: 'Site Klüp', durum: 'Planlandı' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">Sosyal Etkinlikler</h1>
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
