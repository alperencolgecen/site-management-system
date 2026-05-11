import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Search, Plus } from 'lucide-react';

export default function VeriPolitikalariPage() {
  const [search, setSearch] = useState('');

  const columns = [
    { key: 'id', title: 'ID' },
    { key: 'ad', title: 'Politika Adı' },
    { key: 'aciklama', title: 'Açıklama' },
    { key: 'versiyon', title: 'Versiyon' },
    { key: 'durum', title: 'Durum' },
  ];

  const data = [
    { id: 1, ad: 'Gizlilik Politikası', aciklama: 'KVKK uyumlu gizlilik politikası', versiyon: '1.0', durum: 'Aktif' },
    { id: 2, ad: 'Çerez Politikası', aciklama: 'Web sitesi çerez kullanımı', versiyon: '1.0', durum: 'Aktif' },
    { id: 3, ad: 'Aydınlatma Metni', aciklama: 'Veri işleme aydınlatma metni', versiyon: '2.0', durum: 'Aktif' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">Veri Politikaları</h1>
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
