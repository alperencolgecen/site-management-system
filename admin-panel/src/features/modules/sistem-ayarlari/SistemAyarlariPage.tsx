import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Search, Plus } from 'lucide-react';

export default function SistemAyarlariPage() {
  const [search, setSearch] = useState('');

  const columns = [
    { key: 'id', title: 'ID' },
    { key: 'ayar', title: 'Ayar Adı' },
    { key: 'deger', title: 'Değer' },
    { key: 'aciklama', title: 'Açıklama' },
    { key: 'durum', title: 'Durum' },
  ];

  const data = [
    { id: 1, ayar: 'Site Adı', deger: 'Güneş Sitesi', aciklama: 'Sitenin görünen adı', durum: 'Aktif' },
    { id: 2, ayar: 'Aidat Günü', deger: '5', aciklama: 'Her ayın kaçında', durum: 'Aktif' },
    { id: 3, ayar: 'Gecikme Faizi', deger: '%2', aciklama: 'Aylık gecikme oranı', durum: 'Aktif' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">Sistem Ayarları</h1>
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
