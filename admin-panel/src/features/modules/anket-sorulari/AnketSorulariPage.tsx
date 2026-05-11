import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Table } from '@/components/ui/Table';
import { Search, Plus } from 'lucide-react';

export default function AnketSorulariPage() {
  const [search, setSearch] = useState('');

  const columns = [
    { key: 'id', title: 'ID' },
    { key: 'anket', title: 'Anket' },
    { key: 'soru', title: 'Soru' },
    { key: 'tip', title: 'Tip' },
    { key: 'zorunlu', title: 'Zorunlu' },
    { key: 'durum', title: 'Durum' },
  ];

  const data = [
    { id: 1, anket: 'Site Memnuniyeti', soru: 'Siteden memnun musunuz?', tip: 'Çoktan Seçmeli', zorunlu: 'Evet', durum: 'Aktif' },
    { id: 2, anket: 'Site Memnuniyeti', soru: 'Önerileriniz nelerdir?', tip: 'Yazılı', zorunlu: 'Hayır', durum: 'Aktif' },
    { id: 3, anket: 'Hizmet Kalitesi', soru: 'Temizlik hizmeti nasıl?', tip: 'Çoktan Seçmeli', zorunlu: 'Evet', durum: 'Aktif' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">Anket Soruları</h1>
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
