import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Search, Plus } from 'lucide-react';

export default function ZiyaretciKayitlariPage() {
  const [search, setSearch] = useState('');

  const columns = [
    { key: 'id', title: 'ID' },
    { key: 'ad', title: 'Ad' },
    { key: 'soyad', title: 'Soyad' },
    { key: 'ziyaretettigi', title: 'Ziyaret Ettiği' },
    { key: 'giristarih', title: 'Giriş Tarihi' },
    { key: 'cikistarih', title: 'Çıkış Tarihi' },
  ];

  const data = [
    { id: 1, ad: 'Ahmet', soyad: 'Yılmaz', ziyaretettigi: 'Ali Veli', giristarih: '2024-01-15 10:00', cikistarih: '2024-01-15 12:00' },
    { id: 2, ad: 'Ayşe', soyad: 'Demir', ziyaretettigi: 'Fatma Yılmaz', giristarih: '2024-01-15 14:00', cikistarih: '-' },
    { id: 3, ad: 'Mehmet', soyad: 'Kaya', ziyaretettigi: 'Hasan Demir', giristarih: '2024-01-14 09:00', cikistarih: '2024-01-14 11:00' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">Ziyaretçi Kayıtları</h1>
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
