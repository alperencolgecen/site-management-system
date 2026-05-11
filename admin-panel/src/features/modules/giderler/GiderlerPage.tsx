import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Search, Plus } from 'lucide-react';

export default function GiderlerPage() {
  const [search, setSearch] = useState('');

  const columns = [
    { key: 'id', title: 'ID' },
    { key: 'aciklama', title: 'Açıklama' },
    { key: 'kategori', title: 'Kategori' },
    { key: 'tutar', title: 'Tutar' },
    { key: 'tarih', title: 'Tarih' },
    { key: 'durum', title: 'Durum' },
  ];

  const data = [
    { id: 1, aciklama: 'Elektrik Faturası', kategori: 'Fatura', tutar: '5000₺', tarih: '2024-01-15', durum: 'Ödendi' },
    { id: 2, aciklama: 'Temizlik Malzemesi', kategori: 'Malzeme', tutar: '1500₺', tarih: '2024-01-14', durum: 'Ödendi' },
    { id: 3, aciklama: 'Bahçe Bakımı', kategori: 'Bakım', tutar: '2000₺', tarih: '2024-01-13', durum: 'Bekliyor' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">Giderler</h1>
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
