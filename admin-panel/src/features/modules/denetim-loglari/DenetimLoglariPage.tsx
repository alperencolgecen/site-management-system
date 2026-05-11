import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Search, Plus } from 'lucide-react';

export default function DenetimLoglariPage() {
  const [search, setSearch] = useState('');

  const columns = [
    { key: 'id', title: 'ID' },
    { key: 'kullanici', title: 'Kullanıcı' },
    { key: 'islem', title: 'İşlem' },
    { key: 'modul', title: 'Modül' },
    { key: 'tarih', title: 'Tarih' },
    { key: 'ip', title: 'IP Adresi' },
  ];

  const data = [
    { id: 1, kullanici: 'Admin', islem: 'Giriş', modul: 'Sistem', tarih: '2024-01-15 08:30', ip: '192.168.1.1' },
    { id: 2, kullanici: 'Yönetici', islem: 'Kullanıcı Ekleme', modul: 'Kullanıcılar', tarih: '2024-01-15 10:15', ip: '192.168.1.2' },
    { id: 3, kullanici: 'Admin', islem: 'Aidat Güncelleme', modul: 'Aidatlar', tarih: '2024-01-14 14:45', ip: '192.168.1.1' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">Denetim Logları</h1>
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
