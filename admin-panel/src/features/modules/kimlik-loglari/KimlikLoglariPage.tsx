import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Search, Plus } from 'lucide-react';

export default function KimlikLoglariPage() {
  const [search, setSearch] = useState('');

  const columns = [
    { key: 'id', title: 'ID' },
    { key: 'kullanici', title: 'Kullanıcı' },
    { key: 'islem', title: 'İşlem' },
    { key: 'tarih', title: 'Tarih' },
    { key: 'durum', title: 'Durum' },
  ];

  const data = [
    { id: 1, kullanici: 'Ahmet Yılmaz', islem: 'Giriş', tarih: '2024-01-15 09:30', durum: 'Başarılı' },
    { id: 2, kullanici: 'Ayşe Demir', islem: 'Şifre Değiştirme', tarih: '2024-01-15 10:15', durum: 'Başarılı' },
    { id: 3, kullanici: 'Mehmet Kaya', islem: 'Giriş', tarih: '2024-01-15 11:00', durum: 'Başarısız' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">Kimlik Logları</h1>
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
