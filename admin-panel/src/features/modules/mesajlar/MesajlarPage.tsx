import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Search, Plus } from 'lucide-react';

export default function MesajlarPage() {
  const [search, setSearch] = useState('');

  const columns = [
    { key: 'id', title: 'ID' },
    { key: 'gonderen', title: 'Gönderen' },
    { key: 'alici', title: 'Alıcı' },
    { key: 'konu', title: 'Konu' },
    { key: 'tarih', title: 'Tarih' },
    { key: 'durum', title: 'Durum' },
  ];

  const data = [
    { id: 1, gonderen: 'Ali Veli', alici: 'Yönetim', konu: 'Arıza Bildirimi', tarih: '2024-01-15', durum: 'Okunmadı' },
    { id: 2, gonderen: 'Fatma Yılmaz', alici: 'Admin', konu: 'Şikayet', tarih: '2024-01-14', durum: 'Okundu' },
    { id: 3, gonderen: 'Yönetim', alici: 'Tüm Sakinler', konu: 'Genel Duyuru', tarih: '2024-01-13', durum: 'Gönderildi' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">Mesajlar</h1>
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
