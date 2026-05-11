import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Search, Plus } from 'lucide-react';

export default function BildirimLoglariPage() {
  const [search, setSearch] = useState('');

  const columns = [
    { key: 'id', title: 'ID' },
    { key: 'kullanici', title: 'Kullanıcı' },
    { key: 'tip', title: 'Bildirim Tipi' },
    { key: 'konu', title: 'Konu' },
    { key: 'tarih', title: 'Tarih' },
    { key: 'durum', title: 'Durum' },
  ];

  const data = [
    { id: 1, kullanici: 'Ali Veli', tip: 'E-posta', konu: 'Aidat Hatırlatması', tarih: '2024-01-15', durum: 'Gönderildi' },
    { id: 2, kullanici: 'Fatma Yılmaz', tip: 'SMS', konu: 'Toplantı Daveti', tarih: '2024-01-14', durum: 'Gönderildi' },
    { id: 3, kullanici: 'Hasan Demir', tip: 'Push', konu: 'Duyuru', tarih: '2024-01-13', durum: 'Başarısız' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">Bildirim Logları</h1>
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
